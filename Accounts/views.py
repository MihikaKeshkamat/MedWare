from django.db import connection
from django.shortcuts import render
from django.contrib.auth import get_user_model, login, logout
from rest_framework.authentication import SessionAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import (
    UserRegisterSerializer,
    UserLoginSerializer,
    UserSerializer,
    PatientSerializer,
    DoctorProfileSerializer
)
from rest_framework import permissions, status, generics
from .validations import custom_validation, validate_email, validate_password
from .models import DoctorProfile, AppUser
from django.http import JsonResponse

UserModel = get_user_model()


# ------------------- User Registration -------------------
class UserRegister(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        clean_data = custom_validation(request.data)
        serializer = UserRegisterSerializer(data=clean_data)

        if serializer.is_valid(raise_exception=True):
            user = serializer.create(clean_data)
            if user:
                return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(status=status.HTTP_400_BAD_REQUEST)


# ------------------- User Login -------------------
class UserLogin(APIView):
    permission_classes = (permissions.AllowAny,)
    authentication_classes = (SessionAuthentication,)

    def post(self, request):
        data = request.data
        assert validate_email(data)
        assert validate_password(data)

        serializer = UserLoginSerializer(data=data)
        if serializer.is_valid(raise_exception=True):
            user = serializer.check_user(data)
            login(request, user)
            return Response(serializer.data, status=status.HTTP_200_OK)


# ------------------- User Logout -------------------
class UserLogout(APIView):
    permission_classes = (permissions.AllowAny,)
    authentication_classes = ()

    def post(self, request):
        logout(request)
        return Response(status=status.HTTP_200_OK)


# ------------------- Get Authenticated User -------------------
class UserView(APIView):
    permission_classes = (permissions.IsAuthenticated,)
    authentication_classes = (SessionAuthentication,)

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response({'user': serializer.data}, status=status.HTTP_200_OK)


# ------------------- Check Email Availability -------------------
def check_email(request):
    email = request.GET.get('email')
    if email:
        email_exists = AppUser.objects.filter(email=email).exists()
        response_data = {'email_exists': email_exists}
        return JsonResponse(response_data)
    else:
        response_data = {'error': 'Email parameter is missing'}
        return JsonResponse(response_data, status=400)


# ------------------- Patient Profile -------------------
class PatientProfile(APIView):
    permission_classes = (permissions.IsAuthenticated,)
    authentication_classes = (SessionAuthentication,)

    def get(self, request):
        try:
            profile = request.user.patientprofile
        except:
            return Response({'error': 'User does not have a profile'}, status=status.HTTP_404_NOT_FOUND)

        serializer = PatientSerializer(profile)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request):
        try:
            profile = request.user.patientprofile
        except:
            return Response({'error': 'User does not have a profile'}, status=status.HTTP_404_NOT_FOUND)

        serializer = PatientSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ------------------- Doctor Profile List API -------------------
class DoctorProfileListAPIView(generics.ListAPIView):
    serializer_class = DoctorProfileSerializer

    def get_queryset(self):
        speciality = self.kwargs.get('sp', '')
        if speciality == 'All':
            queryset = DoctorProfile.objects.all()
        else:
            queryset = DoctorProfile.objects.filter(speciality__icontains=speciality)
        queryset = queryset.order_by('?')[:12]
        return queryset


# ------------------- Insert Sample Doctor Data -------------------
def insert_data(request):
    query = """
        INSERT INTO "accounts_doctorprofile"
        (name, speciality, sex, experience, work_address, mobile_no, image_link, profile_link)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s);
    """

    values = [
        # Family Medicine
        ('Dr. John Smith', 'Family Medicine', 'male', 15, '123 Main Street', '1111111111',
         'https://example.com/image1.jpg', 'https://example.com/profile1'),
        ('Dr. Emma Thompson', 'Family Medicine', 'female', 12, '456 Elm Street', '2222222222',
         'https://example.com/image2.jpg', 'https://example.com/profile2'),
        ('Dr. David Wilson', 'Family Medicine', 'male', 10, '789 Oak Street', '3333333333',
         'https://example.com/image3.jpg', 'https://example.com/profile3'),
        ('Dr. Lily Rodriguez', 'Family Medicine', 'female', 8, '321 Maple Street', '4444444444',
         'https://example.com/image4.jpg', 'https://example.com/profile4'),

        # Internal Medicine
        ('Dr. Emily Johnson', 'Internal Medicine', 'female', 20, '123 Main Street', '5555555555',
         'https://example.com/image5.jpg', 'https://example.com/profile5'),
        ('Dr. Benjamin Davis', 'Internal Medicine', 'male', 18, '456 Elm Street', '6666666666',
         'https://example.com/image6.jpg', 'https://example.com/profile6'),
        ('Dr. Sophia Thompson', 'Internal Medicine', 'female', 22, '789 Oak Street', '7777777777',
         'https://example.com/image7.jpg', 'https://example.com/profile7'),
        ('Dr. Daniel Wilson', 'Internal Medicine', 'male', 16, '321 Maple Street', '8888888888',
         'https://example.com/image8.jpg', 'https://example.com/profile8'),

        # ... (you can add other categories similarly)
    ]

    with connection.cursor() as cursor:
        cursor.executemany(query, values)
        return render(request, 'index.html')


# ------------------- Check Admin Access -------------------
def check_admin(request):
    email = request.GET.get('email')
    if email:
        try:
            user = AppUser.objects.get(email=email)
            is_superuser = user.is_superuser
            response_data = {'email_exists': True, 'is_superuser': is_superuser}
            return JsonResponse(response_data)
        except AppUser.DoesNotExist:
            response_data = {'email_exists': False, 'is_superuser': False}
            return JsonResponse(response_data)
    else:
        response_data = {'error': 'Email parameter is missing'}
        return JsonResponse(response_data, status=400)
