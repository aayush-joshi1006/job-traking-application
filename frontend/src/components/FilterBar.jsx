// src/components/FilterBar.jsx
import React from "react";

export default function FilterBar({
  search,
  setSearch,
  status,
  setStatus,
  onOpenCreate,
  onSearchSubmit,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
      <div className="flex gap-2 items-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearchSubmit()}
          placeholder="Search company..."
          className="px-3 py-2 rounded border w-64 focus:outline-none"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 rounded border"
        >
          <option value="">All statuses</option>
          <option value="applied">Applied</option>
          <option value="interviewing">Interviewing</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>

        <button
          onClick={onSearchSubmit}
          className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenCreate}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + New Application
        </button>
      </div>
    </div>
  );
}
