"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/admin/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setSuccess(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert("Something went wrong, try again!");
      }
    } catch (err) {
      console.error(err);
      alert("Error sending message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex justify-center bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* LEFT SIDE — IMAGE */}
        <div className="flex justify-center">
          <img
            src="/cont.png"
            alt="Contact"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* RIGHT SIDE — CONTACT FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-200">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">Contact Us</h1>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg border text-gray-900 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg border text-gray-900 focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 rounded-lg border text-gray-900 focus:ring-2 focus:ring-blue-400 outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md border border-blue-700"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {success && (
            <p className="mt-4 text-green-600 font-semibold">
              Message sent! We Will Contact You Soon.
            </p>
          )}

          {/* Extra info */}
          <div className="mt-6 text-gray-900">
            <p><strong>Email:</strong> support@tbscan.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
          </div>
        </div>
      </div>
    </div>
  );
}
