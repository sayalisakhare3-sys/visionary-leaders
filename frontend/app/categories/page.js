"use client";

import { useEffect, useState } from "react";
import "./../../styles/pages.css";

export default function CategoriesPage() {
  const [selected, setSelected] = useState("All");
  const [magazines, setMagazines] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    "All",
    "Technology",
    "Artificial Intelligence",
    "Healthcare",
    "Finance",
    "Startups",
    "Leadership",
  ];

  useEffect(() => {
    fetchMagazines(selected);
  }, [selected]);

  /* ================= FETCH MAGAZINES ================= */
  const fetchMagazines = async (category) => {
    try {
      setLoading(true);

      let url =
        category === "All"
          ? "http://localhost:5000/api/magazines"
          : `http://localhost:5000/api/magazines?category=${encodeURIComponent(
              category
            )}`;

      const res = await fetch(url);
      const data = await res.json();

      if (Array.isArray(data?.data)) {
        setMagazines(data.data);
      } else {
        setMagazines([]);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setMagazines([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <section className="page-header">
        <h1>Categories</h1>
        <p>Browse magazines by category</p>
      </section>

      {/* CATEGORY FILTERS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          padding: "20px",
          justifyContent: "center",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            style={{
              padding: "10px 15px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              background: selected === cat ? "#2563eb" : "#e5e7eb",
              color: selected === cat ? "#fff" : "#000",
              fontWeight: "600",
              transition: "0.2s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="page-container" style={{ padding: "30px" }}>
        {/* LOADING */}
        {loading ? (
          <p style={{ textAlign: "center" }}>Loading magazines...</p>
        ) : magazines.length === 0 ? (
          /* EMPTY STATE */
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "#64748b",
            }}
          >
            <h2>No Magazines Found</h2>
            <p>Try selecting another category.</p>
          </div>
        ) : (
          /* GRID */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {magazines.map((mag) => (
              <div
                key={mag._id}
                style={{
                  background: "#fff",
                  padding: "15px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  transition: "0.2s",
                }}
              >
                {/* IMAGE */}
                <img
                  src={mag.coverImage || "/placeholder.jpg"}
                  alt={mag.title}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                />

                {/* TITLE */}
                <h3 style={{ marginBottom: "5px" }}>{mag.title}</h3>

                {/* EDITION */}
                <p style={{ color: "#64748b" }}>{mag.edition}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}