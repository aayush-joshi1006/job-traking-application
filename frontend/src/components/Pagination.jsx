// src/components/Pagination.jsx
import React from "react";

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const prev = () => setPage(Math.max(1, page - 1));
  const next = () => setPage(Math.min(totalPages, page + 1));

  return (
    <div className="flex items-center justify-center gap-2 mt-4">
      <button
        onClick={prev}
        className="px-3 py-1 border rounded"
        disabled={page === 1}
      >
        Prev
      </button>

      <span className="px-3 py-1 border rounded">
        {page} / {totalPages}
      </span>

      <button
        onClick={next}
        className="px-3 py-1 border rounded"
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}
