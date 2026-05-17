"use client";

import { useState } from "react";

// Replace with your actual n8n webhook URL
const N8N_WEBHOOK_URL =
  "https://bilikhan.app.n8n.cloud/webhook-test/c4448c28-b287-4164-8b84-d32d9a9d11bc";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget); // includes file + text inputs

    try {
      await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        body: formData, // send as multipart/form-data
      });
    } catch (error) {
      // ignore errors, no notification
    } finally {
      setLoading(false);
      window.location.reload(); // refresh page after submit
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Auto Fee Submission Form</h1>

        {/* Student Name */}
        <div>
          <label htmlFor="name" className="block mb-1 font-medium">
            Student Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Enter your name"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Roll Number */}
        <div>
          <label htmlFor="rollNo" className="block mb-1 font-medium">
            Roll Number
          </label>
          <input
            id="rollNo"
            name="rollNo"
            placeholder="Enter roll number"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block mb-1 font-medium">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Chalan Number */}
        <div>
          <label htmlFor="chalanNo" className="block mb-1 font-medium">
            Chalan Number
          </label>
          <input
            id="chalanNo"
            name="chalanNo"
            placeholder="Enter chalan number"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Station / Branch */}
        <div>
          <label htmlFor="station" className="block mb-1 font-medium">
            Station / Branch
          </label>
          <input
            id="station"
            name="station"
            placeholder="Enter station"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Fee Amount */}
        <div>
          <label htmlFor="amount" className="block mb-1 font-medium">
            Fee Amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            placeholder="Enter amount"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Quarter */}
        <div>
          <label htmlFor="quarter" className="block mb-1 font-medium">
            Select Quarter
          </label>
          <select
            id="quarter"
            name="quarter"
            required
            className="w-full border p-2 rounded"
          >
            <option value="">Select Quarter</option>
            <option value="Q1">Quarter 1</option>
            <option value="Q2">Quarter 2</option>
            <option value="Q3">Quarter 3</option>
            <option value="Q4">Quarter 4</option>
          </select>
        </div>

        {/* Picture / File Upload */}
        <div>
          <label htmlFor="picture" className="block mb-1 font-medium">
            Upload Picture
          </label>
          <input
            id="picture"
            name="picture"
            type="file"
            accept="image/*"
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Fee"}
        </button>
      </form>
    </main>
  );
}
