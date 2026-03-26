"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
  });

  const handleSubmit = async () => {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-[calc(100vh-132px)] flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-semibold mb-6 text-center">
            Book Your Stay
          </h1>

          <input
            placeholder="Name"
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Email"
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="date"
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, checkIn: e.target.value })
            }
          />

          <input
            type="date"
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({ ...form, checkOut: e.target.value })
            }
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
          >
            Confirm Booking
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}
