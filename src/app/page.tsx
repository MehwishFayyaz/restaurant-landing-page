"use client";
import { useState } from "react";

export default function Page() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [people, setPeople] = useState("");
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("Your reservation has been submitted — we’ll contact you soon.");
    const subject = encodeURIComponent("New Reservation: " + name);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nGuests: ${people}\nDate & Time: ${when}\nNote: ${note}`
    );
    window.location.href = `mailto:owner@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-500 text-blue-900 rounded-full text-2xl font-bold shadow-lg">
            M.F
          </div>
          <h1 className="text-5xl font-extrabold mt-6">M.F Royal Dining</h1>
          <p className="mt-4 text-lg text-yellow-300 italic">
            Where Taste Meets Elegance
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#reserve"
              className="bg-yellow-500 text-blue-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-400 transition"
            >
              Reserve Now
            </a>
            <a
              href="#menu"
              className="border border-yellow-500 text-yellow-500 font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 hover:text-blue-900 transition"
            >
              View Menu
            </a>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
          Our Royal Menu
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-blue-800 text-white rounded-xl shadow-lg p-6 border-2 border-yellow-500">
            <h3 className="text-xl font-bold">Royal Biryani</h3>
            <p className="text-sm text-gray-200">Fragrant rice with rich spices</p>
            <p className="text-yellow-400 font-bold mt-2">PKR 1200</p>
          </div>
          <div className="bg-blue-800 text-white rounded-xl shadow-lg p-6 border-2 border-yellow-500">
            <h3 className="text-xl font-bold">Classic Qorma</h3>
            <p className="text-sm text-gray-200">Creamy gravy with tender meat</p>
            <p className="text-yellow-400 font-bold mt-2">PKR 850</p>
          </div>
          <div className="bg-blue-800 text-white rounded-xl shadow-lg p-6 border-2 border-yellow-500">
            <h3 className="text-xl font-bold">Coconut Delight</h3>
            <p className="text-sm text-gray-200">Sweet & refreshing</p>
            <p className="text-yellow-400 font-bold mt-2">PKR 250</p>
          </div>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="reserve" className="bg-gray-50 py-16 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-xl border border-blue-200 p-8">
          <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Make a Reservation
          </h2>
          <form onSubmit={submit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
            />
            <select
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              required
              className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
            >
              <option value="">Number of Guests</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5+</option>
            </select>
            <input
              type="datetime-local"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              required
              className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
            />
            <textarea
              placeholder="Special Request (Optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
              rows={3}
            />
            <button
              type="submit"
              className="w-full bg-yellow-500 text-blue-900 font-bold py-3 rounded-lg shadow hover:bg-yellow-400 transition"
            >
              Confirm Reservation
            </button>
            {msg && <p className="text-green-600 text-sm text-center">{msg}</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} M.F Royal Dining • All Rights Reserved</p>
      </footer>
    </div>
  );
}