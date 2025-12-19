import { useState } from "react";
import API from "../services/api";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    try {
      await API.post("/subscribe", { email });
      alert("Subscribed successfully");
      setEmail("");
    } catch {
      alert("Already subscribed or error occurred");
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold mb-3">
        Newsletter
      </h3>

      <p className="text-gray-400 text-sm mb-4">
        Get updates about our latest projects.
      </p>

      <div className="flex gap-2">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-3 py-2 rounded-md border"
        />

        <button
          onClick={handleSubscribe}
          className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-gray-200 transition"
        >
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default Newsletter;
