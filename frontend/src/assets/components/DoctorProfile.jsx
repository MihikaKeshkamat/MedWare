import React from "react";

const DoctorProfile = ({ doctors }) => {
  return (
    <article className="flex justify-center w-screen gap-10 flex-wrap p-5">
      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="w-72 h-auto bg-white rounded-2xl shadow-md flex flex-col items-center p-5 hover:scale-105 transition-transform duration-300"
        >
          {/* Doctor Image */}
          <img
            className="w-24 h-24 mb-3 rounded-full shadow-lg object-cover"
            src={doctor.image_link}
            alt={doctor.name || "Doctor"}
          />

          {/* Doctor Name & Speciality */}
          <h5 className="text-xl text-gray-900 font-semibold text-center">
            {doctor.name}
          </h5>
          <span className="text-gray-600 font-medium text-center mb-2">
            {doctor.speciality}
          </span>

          {/* Contact & View Profile Buttons */}
          <div className="flex mt-4 space-x-3 md:mt-6">
            <a
              href={`tel:${doctor.mobile_no}`}
              className="w-24 h-10 py-2 text-sm font-semibold text-center text-white bg-teal-500 rounded-lg hover:bg-teal-600 transition-all duration-200"
            >
              Contact
            </a>
            <a
              href="#"
              className="w-24 h-10 py-2 text-sm font-semibold text-center text-teal-500 border border-teal-500 rounded-lg hover:bg-teal-500 hover:text-white transition-all duration-200"
            >
              View Profile
            </a>
          </div>

          {/* Experience */}
          <div className="mt-2 italic text-gray-500 text-sm font-medium">
            {doctor.experience} Years of Experience
          </div>

          {/* Work Address */}
          <div className="px-2 mt-3 text-gray-700 w-full">
            <h2 className="text-base font-semibold">Work Address:</h2>
            <p className="italic text-sm h-14 overflow-y-auto">
              {doctor.work_address}
            </p>
          </div>
        </div>
      ))}
    </article>
  );
};

export default DoctorProfile;
