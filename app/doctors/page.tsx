"use client";

import Navbar from "../components/Navbar";

export default function DoctorsPage() {
  const doctors = [
    {
      name: "Dr. Ananya Sharma",
      specialization: "TB Specialist",
      experience: "10 years experience",
      email: "ananya.sharma@tbscan.com",
      phone: "+91 98765 43210",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Dr. Rohit Verma",
      specialization: "TB Specialist",
      experience: "8 years experience",
      email: "rohit.verma@tbscan.com",
      phone: "+91 91234 56789",
      photo: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      name: "Dr. Priya Kapoor",
      specialization: "TB Specialist",
      experience: "12 years experience",
      email: "priya.kapoor@tbscan.com",
      phone: "+91 99887 66554",
      photo: "https://randomuser.me/api/portraits/women/47.jpg",
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Doctors Page */}
      <div className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-blue-100 via-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-12 text-center">
            TB Specialists
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {doctors.map((doc, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transform transition-all duration-300 hover:shadow-2xl"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-100 mb-4">
                  <img
                    src={doc.photo}
                    alt={doc.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <h2 className="text-xl font-bold text-gray-900">{doc.name}</h2>
                <p className="text-blue-600 font-semibold mb-1">{doc.specialization}</p>
                <p className="text-gray-600 text-sm mb-2">{doc.experience}</p>
                <p className="text-gray-500 text-sm">{doc.email}</p>
                <p className="text-gray-500 text-sm">{doc.phone}</p>

                <a
                  href="/contact"
                  className="mt-5 bg-gradient-to-r from-blue-400 to-blue-600 text-white px-6 py-2 rounded-full shadow-lg hover:from-blue-500 hover:to-blue-700 transition-all font-semibold"
                >
                  Book Appointment
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
