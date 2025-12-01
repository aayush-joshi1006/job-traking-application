// src/components/ApplicationItem.jsx
import React, { useState } from "react";

const STATUSES = ["applied", "interviewing", "offer", "rejected"];

export default function ApplicationItem({ app, onUpdateStatus, onDelete }) {
  const [updating, setUpdating] = useState(false);
  const [status, setStatus] = useState(app.status);

  const handleStatusChange = async (e) => {
    const next = e.target.value;
    setStatus(next);
    setUpdating(true);
    await onUpdateStatus(app._id, next);
    setUpdating(false);
  };

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div>
        <h3 className="font-semibold text-lg">{app.companyName}</h3>
        <p className="text-sm text-gray-600">{app.jobTitle}</p>
        <p className="text-xs text-gray-500">
          Applied: {new Date(app.appliedAt).toLocaleDateString()}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <select
          value={status}
          onChange={handleStatusChange}
          disabled={updating}
          className="px-3 py-2 border rounded"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          onClick={() => onDelete(app._id)}
          className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
