import { useState } from "react";
import API from "../services/api";

const ContactForm = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/contact", form);
      alert("Contact form submitted successfully");

      setForm({
        fullName: "",
        email: "",
        mobile: "",
        city: "",
      });
    } catch {
      alert("Error submitting form");
    }
  };

  return (
    <div className="w-full bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Get in Touch
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-black outline-none"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-black outline-none"
          required
        />

        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-black outline-none"
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-4 py-3 focus:ring-2 focus:ring-black outline-none"
          required
        />

        <button
          type="submit"
          className="mt-3 bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
