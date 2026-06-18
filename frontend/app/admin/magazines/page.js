"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/utils/api";
import { safeText, getImageUrl, safeArray } from "@/utils/normalize";

export default function MagazinesPage() {
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMagazines();
  }, []);

  /* ================= FETCH MAGAZINES ================= */
  const fetchMagazines = async () => {
    try {
      setLoading(true);

      const data = await api("/magazines", {
        method: "GET",
      });

      setMagazines(safeArray(data?.data));
    } catch (err) {
      console.error("Fetch magazines error:", err);
      setMagazines([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE MAGAZINE ================= */
  const deleteMagazine = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this magazine?"
    );

    if (!confirmDelete) return;

    try {
      await api(`/magazines/${id}`, {
        method: "DELETE",
      });

      alert("Magazine deleted successfully ✔");

      // instant UI update
      setMagazines((prev) =>
        prev.filter((mag) => (mag._id || mag.id) !== id)
      );
    } catch (err) {
      console.error("Delete magazine error:", err);
      alert(err.message || "Delete failed");
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <p
            style={{
              color: "#2563eb",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Magazine Control
          </p>

          <h1 className="admin-title">Magazine Management</h1>
        </div>

        <Link href="/admin/magazines/create">
          <button
            className="admin-button"
            style={{ padding: "12px 20px" }}
          >
            + Upload Magazine
          </button>
        </Link>
      </div>

      {/* INFO CARD */}
      <div className="admin-card" style={{ marginBottom: "30px" }}>
        <h2>Published Magazine Editions</h2>
        <p>
          Manage all uploaded magazine editions, review covers, and remove
          outdated publications.
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="admin-card">
          <p>Loading magazines...</p>
        </div>
      ) : magazines.length === 0 ? (
        <div className="empty-state">
          <h2>No Magazines Yet</h2>
          <p>Uploaded magazine editions will appear here.</p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "24px",
          }}
        >
          {magazines.map((mag) => (
            <div
              key={mag._id || mag.id}
              className="admin-card"
              style={{
                padding: "0",
                overflow: "hidden",
                borderRadius: "18px",
              }}
            >
              {/* IMAGE */}
              <div style={{ height: "220px", overflow: "hidden" }}>
                <img
                  src={getImageUrl(mag.coverImage)}
                  alt={safeText(mag.title)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* CONTENT */}
              <div style={{ padding: "22px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#2563eb",
                    textTransform: "uppercase",
                  }}
                >
                  Edition
                </span>

                <h3
                  style={{
                    marginTop: "10px",
                    marginBottom: "10px",
                    fontSize: "22px",
                    lineHeight: "1.4",
                  }}
                >
                  {safeText(mag.title)}
                </h3>

                <p style={{ color: "#64748b", marginBottom: "20px" }}>
                  {safeText(mag.edition)}
                </p>

                {/* ACTIONS */}
                <div style={{ display: "flex", gap: "10px" }}>
                  <Link
                    href={`/admin/magazines/${mag._id || mag.id}`}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      padding: "12px",
                      background: "#2563eb",
                      color: "#fff",
                      borderRadius: "10px",
                      textDecoration: "none",
                      fontWeight: 600,
                    }}
                  >
                    View
                  </Link>

                  <button
                    onClick={() => deleteMagazine(mag._id || mag.id)}
                    style={{
                      flex: 1,
                      padding: "12px",
                      background: "#dc2626",
                      color: "#fff",
                      border: "none",
                      borderRadius: "10px",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}