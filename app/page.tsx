import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Hero Section */}
      <div className="relative flex flex-col items-center justify-center h-[90vh] px-6">
        <h1 className="absolute top-10 left-4 z-30text-5xl md:text-6xl font-bold text-gray-800 mb-8 text-center z-10 relative">
          Welcome to Disease Detection App
        </h1>

        {/* Hero Image */}
        <div className="absolute top-10 left-8 z-30 w-full max-w-4xl relative z-0 rounded-3xl overflow-hidden shadow-xl">
          <Image
            src="/image12.png"
            alt="Disease Detection"
            width={900}
            height={500}
            className="w-full h-auto"
          />

          {/* Text at top-left inside image */}
          <div className="absolute top-18 left-8 z-30">
            <h1 className="text-5xl md:text-5xl lg:text-5xl font-extrabold text-white drop-shadow-xl">
              Detect Tuberculosis 
            </h1>
            <h2 className="absolute top-18 left-8 z-30 text-10xl md:text-10xl lg:text-2xl font-extrabold text-white drop-shadow-xl mt-2">
              And Book Doctor Now!
            </h2>
</div>

          {/* Button over Image */}
          <a
            href="/tb"
            className="absolute bottom-10 left-1/4 transform -translate-x-1/2 bg-white hover:bg-gray-200 text-blue-600 font-bold px-10 py-5 rounded-2xl shadow-lg transition-all duration-300 z-20"
          >
            Check Now
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
