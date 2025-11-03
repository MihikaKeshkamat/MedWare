from Accounts.models import symptoms_diseases, Predicted_Diseases
from Accounts.serializers import PredictionSerializer
from django.shortcuts import render
import pandas as pd
import numpy as np
from django_pandas.io import read_frame
from imblearn.over_sampling import RandomOverSampler
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from rest_framework.decorators import api_view
from rest_framework.response import Response
import csv
from django.db import transaction
import os
import pickle


# ------------------- Insert Training Data from CSV -------------------
def insert_patient_data(request):
    data = os.path.join(os.path.dirname(os.path.realpath(__file__)), 'Training.csv')

    with open(data, 'r') as file:
        reader = csv.reader(file)
        next(reader)  # Skip header

        with transaction.atomic():
            for row in reader:
                # Convert symptoms to integer values
                symptom_values = [int(value) for value in row[:-1]]
                prognosis = row[-1]

                # Map the field names dynamically
                field_names = [
                    field.name for field in symptoms_diseases._meta.get_fields()
                    if field.name != 'id' and field.name != 'prognosis'
                ]
                field_values = dict(zip(field_names, symptom_values))

                # Create and save instance
                instance = symptoms_diseases.objects.create(prognosis=prognosis, **field_values)
                instance.save()

        return render(request, 'index.html')


# ------------------- Scale and Oversample Dataset -------------------
def scale_dataset(dataframe, oversample=False):
    X = dataframe[dataframe.columns[:-1]].values
    y = dataframe[dataframe.columns[-1]].values

    scaler = StandardScaler()
    X = scaler.fit_transform(X)

    if oversample:
        ros = RandomOverSampler()
        X, y = ros.fit_resample(X, y)

    data = np.hstack((X, np.reshape(y, (-1, 1))))
    return data, X, y


# ------------------- Train SVM Model -------------------
svm_model = None


def train(request):
    global svm_model

    data = pd.DataFrame.from_records(symptoms_diseases.objects.all().values()).drop('id', axis=1)
    train_data, X, Y = scale_dataset(data, oversample=True)

    svm_model = SVC(probability=True)
    svm_model = svm_model.fit(X, Y)

    # Save model for later predictions
    with open('model.pkl', 'wb') as f:
        pickle.dump(svm_model, f)

    return render(request, 'index.html')


# ------------------- Predict Disease -------------------
@api_view()
def predict(request, symptoms=''):
    with open('model.pkl', 'rb') as f:
        svm_model = pickle.load(f)

    # Convert input symptoms string to array
    x = np.asarray(list(symptoms), dtype=np.int_)
    x = x[1:]  # Remove the first element if unnecessary (as in guide)
    x = x.reshape(-1, 1)

    scaler = StandardScaler()
    x = scaler.fit_transform(x)
    x_ = x.reshape(1, -1)

    # Predict using the trained model
    Y_ = svm_model.predict(x_)
    probas = svm_model.predict_proba(x_)

    # Extract top 5 most probable diseases
    top5_indices = np.argsort(probas, axis=1)[:, -5:]
    top5_values = np.take_along_axis(probas, top5_indices, axis=1)
    top5_labels = svm_model.classes_[top5_indices]

    # Get top 5 diseases and their probabilities
    pd_labels = top5_labels[0][::-1].tolist()
    pd_prob = top5_values[0][::-1].astype(float).tolist()

    predicted_disease = pd_labels[0]

    # ------------------- Doctor Mapping -------------------
    Rheumatologist = ['Osteoarthristis', 'Arthritis']
    Cardiologist = ['Heart attack', 'Bronchial Asthma', 'Hypertension']
    ENT_specialist = ['(vertigo) Paroymsal  Positional Vertigo', 'Hypothyroidism']
    Neurologist = ['Varicose veins', 'Paralysis (brain hemorrhage)', 'Migraine']
    Allergist_Immunologist = [
        'Allergy', 'Pneumonia', 'AIDS', 'Common Cold', 'Tuberculosis', 'Malaria'
    ]
    Urologist = ['Urinary tract infection', 'Dimorphic hemmorhoids (piles)']
    Dermatologist = ['Acne', 'Chicken pox', 'Fungal infection', 'Psoriasis', 'Impetigo']
    Gastroenterologist = [
        'Peptic ulcer disease', 'GERD', 'Chronic cholestasis', 'Alcoholic hepatitis',
        'Jaundice', 'hepatitis A', 'Hepatitis B', 'Hepatitis C', 'Hepatitis D', 'Hepatitis E'
    ]

    if predicted_disease in Rheumatologist:
        consultdoctor = "Rheumatologist"
    elif predicted_disease in Cardiologist:
        consultdoctor = "Cardiologist"
    elif predicted_disease in ENT_specialist:
        consultdoctor = "ENT specialist"
    elif predicted_disease in Neurologist:
        consultdoctor = "Neurologist"
    elif predicted_disease in Allergist_Immunologist:
        consultdoctor = "Allergist/Immunologist"
    elif predicted_disease in Urologist:
        consultdoctor = "Urologist"
    elif predicted_disease in Dermatologist:
        consultdoctor = "Dermatologist"
    elif predicted_disease in Gastroenterologist:
        consultdoctor = "Gastroenterologist"
    else:
        consultdoctor = "Other"

    # ------------------- Save Predictions -------------------
    Predicted_Diseases.objects.all().delete()
    Predicted_Diseases.objects.create(
        diseases=pd_labels,
        diseases_prob=pd_prob,
        consult_doctor=consultdoctor
    )

    data = Predicted_Diseases.objects.all()
    serializer = PredictionSerializer(data, many=True)
    return Response(serializer.data, template_name=None)

