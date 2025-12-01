// src/components/CreateApplicationModal.jsx
import React, { useState } from "react";

export default function CreateApplicationModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({
    companyName: "",
    jobTitle: "",
    appliedAt: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.companyName || !form.jobTitle) {
      setError("Company name and job title are required");
      return;
    }
    try {
      setLoading(true);
      await onCreate(form);
      setForm({ companyName: "", jobTitle: "", appliedAt: "" });
      onClose();
    } catch (err) {
      setError(err?.message || "Create failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded p-5 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-3">New Application</h3>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Company name"
            className="w-full px-3 py-2 border rounded"
          />
          <input
            name="jobTitle"
            value={form.jobTitle}
            onChange={handleChange}
            placeholder="Job title"
            className="w-full px-3 py-2 border rounded"
          />
          <input
            name="appliedAt"
            value={form.appliedAt}
            onChange={handleChange}
            placeholder="Applied date (optional) - YYYY-MM-DD"
            className="w-full px-3 py-2 border rounded"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
