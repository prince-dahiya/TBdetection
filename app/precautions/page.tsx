"use client";
import Navbar from "../components/Navbar";

export default function PreventionTipsPage() {
  const tips = [
    {
      icon: "😷",
      title: "Wear a Mask",
      description:
        "Always wear a mask in crowded or enclosed places to prevent TB infection.",
    },
    {
      icon: "🧼",
      title: "Hand Hygiene",
      description: "Wash hands frequently with soap and water to reduce the spread.",
    },
    {
      icon: "🏥",
      title: "Regular Checkups",
      description:
        "Visit a doctor regularly for TB screening and early detection.",
    },
    {
      icon: "🥗",
      title: "Healthy Diet",
      description:
        "Eat a nutritious diet rich in vitamins and proteins to strengthen immunity.",
    },
    {
      icon: "💉",
      title: "Vaccination",
      description:
        "Ensure proper vaccination, including BCG, as advised by healthcare providers.",
    },
    {
      icon: "🏠",
      title: "Ventilation",
      description:
        "Keep your living spaces well-ventilated to reduce the risk of airborne TB bacteria.",
    },
    {
      icon: "🚭",
      title: "Avoid Smoking",
      description:
        "Smoking weakens the lungs and increases susceptibility to TB infection.",
    },
    {
      icon: "💧",
      title: "Stay Hydrated",
      description:
        "Drink plenty of water to keep your body strong and support your immune system.",
    },
    {
      icon: "🧑‍🤝‍🧑",
      title: "Inform Close Contacts",
      description:
        "Notify family and close contacts if diagnosed, so they can get screened.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-blue-100 to-blue-200 transition-colors duration-700">
      {/* Navbar */}
      <Navbar />

      {/* Page content */}
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-12 text-center animate-fadeIn">
          TB Prevention Tips
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="bg-white/70 backdrop-blur-md rounded-3xl shadow-lg p-6 flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-200 hover:to-blue-400"
            >
              <div className="text-5xl mb-4 animate-bounce">{tip.icon}</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{tip.title}</h2>
              <p className="text-gray-700 text-sm">{tip.description}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
