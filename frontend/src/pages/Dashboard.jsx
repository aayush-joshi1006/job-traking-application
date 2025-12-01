// src/pages/Dashboard.jsx
import React, { useEffect, useState, useCallback } from "react";
import { getJobs, createJob, updateJobStatus, deleteJob } from "../api/jobApi";
import FilterBar from "../components/FilterBar";
import ApplicationItem from "../components/ApplicationItem";
import Pagination from "../components/Pagination";
import CreateApplicationModal from "../components/CreateApplicationModel";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../api/authApi"; // ← make sure this import exists
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { setUser } = useAuth(); // make sure you already have this

  const handleLogout = async () => {
    try {
      await logoutUser(); // calls POST /api/user/logout
      setUser(null); // clear user from context
      navigate("/login"); // redirect to login page
    } catch (err) {
      console.error("Logout failed", err);
      alert("Could not logout. Try again.");
    }
  };

  const fetchJobs = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError("");
    try {
      const params = { page, limit: pageSize };
      if (search) params.search = search;
      if (status) params.status = status;

      const res = await getJobs(params);
      setApps(res.data.data || []);
      const meta = res.data.meta || {};
      setTotalPages(meta.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load applications");
    } finally {
      setLoading(false);
    }
  }, [user, page, pageSize, search, status]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleCreate = async (payload) => {
    await createJob(payload);
    setPage(1); // jump back to page 1 to show newest
    await fetchJobs();
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await updateJobStatus(id, { status: newStatus });
      await fetchJobs();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this application?")) return;
    try {
      await deleteJob(id);
      await fetchJobs();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (authLoading) return <div className="p-6">Checking auth...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Job Applications</h1>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email}</span>

          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        onOpenCreate={() => setModalOpen(true)}
        onSearchSubmit={() => {
          setPage(1);
          fetchJobs();
        }}
      />

      {error && <div className="text-red-500 mb-3">{error}</div>}

      {loading ? (
        <div className="text-center py-12">Loading...</div>
      ) : (
        <>
          <div className="grid gap-3">
            {apps.length === 0 ? (
              <div className="text-center text-gray-600 py-6">
                No applications found.
              </div>
            ) : (
              apps.map((app) => (
                <ApplicationItem
                  key={app._id}
                  app={app}
                  onUpdateStatus={handleUpdateStatus}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={(p) => {
              setPage(p);
            }}
          />
        </>
      )}

      <CreateApplicationModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreate}
      />
    </div>
  );
}
