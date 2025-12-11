"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    schoolName: "",
    municipalityNo: "",
    place: "",
    district: "",
    passMarks: "",
    fullMarks: "",
    time: "",
    terminalExam: "",
    year: "",
    subject: ""
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setMessage("Please upload an image with questions.");
      return;
    }

    setLoading(true);
    setMessage("");
    setPdfUrl(null);

    const data = new FormData();
    data.append("file", file);
    data.append("payload", JSON.stringify(formData));

    try {
      const res = await fetch("/api/send/route", { method: "POST", body: data });
      const result = await res.json();
      if (result.success) {
        setMessage("Exam paper generated successfully!");
        setPdfUrl(result.pdfUrl);
      } else {
        setMessage("Failed to generate exam paper.");
      }
    } catch (err) {
      setMessage("Error: " + err);
    }

    setLoading(false);
  };

  return (
    <div className="relative max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10 font-sans">
    {loading && (
      <div className="absolute inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50 rounded-lg">
      <div className="loader border-4 border-blue-600 border-t-transparent rounded-full w-12 h-12 animate-spin"></div>
      </div>
    )}

    <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
    Exam Paper Generator
    </h1>

    <form className="space-y-6" onSubmit={handleSubmit}>
    {/* --- School Info Section --- */}
    <div className="border p-4 rounded-lg bg-gray-50">
    <h2 className="text-xl font-semibold mb-4 text-gray-700">School Info</h2>

    <div className="space-y-4">
    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">School Name</label>
    <select
    name="schoolName"
    value={formData.schoolName}
    onChange={handleChange}
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
    <option value="">Select School</option>
    <option value="Hathausa High School">Hathausa Little Star English Boarding School</option>
    <option value="Little Star English Boarding">Little Star English Boarding</option>
    </select>
    </div>

    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">District</label>
    <select
    name="district"
    value={formData.district}
    onChange={handleChange}
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
    <option value="">Select District</option>
    <option value="Kapilvastu">Kapilvastu</option>
    <option value="Rupandehi">Rupandehi</option>
    </select>
    </div>

    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">Place [ex: Odari]</label>
    <input
    type="text"
    name="place"
    value={formData.place}
    onChange={handleChange}
    placeholder="Enter Place"
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    </div>

    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">Municipality and Municipality No. [ex: Kapilvastu - 10 ]</label>
    <input
    type="text"
    name="municipalityNo"
    value={formData.municipalityNo}
    onChange={handleChange}
    placeholder="Enter Municipality No."
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    </div>
    </div>
    </div>

    {/* --- Exam Info Section --- */}
    <div className="border p-4 rounded-lg bg-gray-50">
    <h2 className="text-xl font-semibold mb-4 text-gray-700">Exam Info</h2>

    <div className="space-y-4">
    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">Terminal Examination</label>
    <select
    name="terminalExam"
    value={formData.terminalExam}
    onChange={handleChange}
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
    <option value="">Select Exam</option>
    <option value="First Terminal Exam">First Terminal Examination</option>
    <option value="Second Terminal Exam">Second Terminal Examination</option>
    <option value="Half-Yealy Examination">Half-Yealy Examination</option>
    <option value="Annual Examination">Annual Examination</option>
    <option value="Pre. SEE Examination">Pre. SEE Examination</option>
    <option value="Monthly Test">Monthly Test - Baisakh</option>
    </select>
    </div>

    {["PassMarks", "FullMarks", "Time", "Year", "Subject"].map((key) => (
      <div key={key} className="flex flex-col">
      <label className="text-gray-700 font-medium mb-1">
      {key.replace(/([A-Z])/g, " $1")}
      </label>
      <input
      type="text"
      name={key}
      value={formData[key as keyof typeof formData]}
      onChange={handleChange}
      placeholder={`Enter ${key.replace(/([A-Z])/g, " $1")}`}
      className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      </div>
    ))}

    <div className="flex flex-col">
    <label className="text-gray-700 font-medium mb-1">Upload Questions Image</label>
    <input
    type="file"
    accept="image/*"
    onChange={(e) => setFile(e.target.files?.[0] || null)}
    className="border border-gray-300 rounded px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    </div>
    </div>
    </div>

    <button
    type="submit"
    disabled={loading}
    className={`w-full py-3 rounded font-bold text-white ${
      loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
    }`}
    >
    {loading ? "Generating..." : "Generate Exam Paper"}
    </button>
    </form>

    {message && <p className="mt-4 text-center text-green-600 font-medium">{message}</p>}

    {pdfUrl && (
      <div className="mt-6 text-center">
      <a
      href={pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
      >
      Download PDF
      </a>
      </div>
    )}

    <style>
    {`
      .loader {
        border-top-color: transparent;
        border-left-color: #3b82f6;
      }
      `}
      </style>
      </div>
  );
}
