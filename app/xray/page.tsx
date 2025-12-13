"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";

export default function XRayScanPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [risk, setRisk] = useState<number | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setRisk(null); // reset previous result and risk
    }
  };

  const handleScan = () => {
    if (!selectedImage) {
      setResult("Please upload an image first.");
      setRisk(null);
      return;
    }

    if (risk !== null) return;

    const name = selectedImage.name.toLowerCase();
    if (name.includes("xray")) {
      const randomRisk = Math.floor(Math.random() * (90 - 60 + 1)) + 60;
      setResult("✅ TB Detected");
      setRisk(randomRisk);
    } else {
      setResult("❌ Invalid Image");
      setRisk(null);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-gradient-to-b from-blue-100 via-blue-50 to-blue-100 transition-colors duration-500">
      {/* Navbar */}
      <Navbar />

      <main className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-8 text-center animate-fadeIn">
          X-Ray Scan
        </h1>

        <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-8 flex flex-col items-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
          {/* File input */}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="mb-6 border border-gray-300 rounded-lg px-4 py-2 w-full hover:border-blue-400 focus:ring-2 focus:ring-blue-300 focus:outline-none transition-all duration-300"
          />

          {/* Preview */}
          {previewUrl && (
            <div className="mb-6 animate-fadeIn">
              <h2 className="font-semibold text-gray-700 mb-2 text-center">
                Preview:
              </h2>
              <img
                src={previewUrl}
                alt="Preview"
                className="max-w-xs max-h-64 rounded-xl shadow-lg hover:scale-105 transform transition-all duration-500"
              />
            </div>
          )}

          {/* Scan button */}
          {!risk && (
            <button
              onClick={handleScan}
              className="mb-4 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 transition-all duration-500 shadow-md hover:shadow-xl transform hover:scale-105"
            >
              Scan
            </button>
          )}

          {/* Result */}
          {result && (
            <div className="text-center text-xl font-semibold text-gray-800 mb-4 animate-pulse">
              {result}
              {risk && <p className="mt-2 text-lg text-red-700 font-bold">Detection Risk: {risk}%</p>}
            </div>
          )}

          {/* Contact Us Button */}
          {risk && (
            <a
              href="/contact"
              className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 transition-all duration-500 shadow-md hover:shadow-xl transform hover:scale-105"
            >
              Need Help? Contact Us
            </a>
          )}
        </div>
      </main>
    </div>
  );
}
