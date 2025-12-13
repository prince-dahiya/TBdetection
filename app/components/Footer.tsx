export default function Footer() {
  return (
    <footer className="w-full bg-white text-gray-700 py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo + About */}
        <div>
          <h2 className="text-xl font-semibold text-black mb-3">TB Detection</h2>
          <p className="text-sm leading-relaxed">
            AI-powered Tuberculosis Detection platform using X-Ray analysis.
            Fast, accurate, and easy to use.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-black transition">Home</a></li>
            <li><a href="#" className="hover:text-black transition">Detection</a></li>
            <li><a href="#" className="hover:text-black transition">X-Ray Scan</a></li>
            <li><a href="#" className="hover:text-black transition">About</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-black mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@tbdetection.ai</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-300 mt-8 pt-4 text-center text-sm">
        © {new Date().getFullYear()} TB Detection. All Rights Reserved.
      </div>
    </footer>
  );
}
