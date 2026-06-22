"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import "./../../styles/pages.css";

type Magazine = {
  id: number;
  title: string;
  description?: string;
  coverImage?: string;
  slug?: string;
};

export default function MagazinesPage() {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category") || "All";

  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMagazines = async () => {
    try {
      setLoading(true);

      let url = "http://localhost:5000/api/magazines";

      if (category && category !== "All") {
        url += `?category=${encodeURIComponent(category)}`;
      }

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch magazines");
      }

      const data = await res.json();

      setMagazines(Array.isArray(data?.data) ? data.data : []);
    } catch (error) {
      console.error("ERROR FETCHING MAGAZINES:", error);
      setMagazines([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMagazines();
  }, [category]);

  return (
    <>
      {/* HEADER */}
      <section className="page-header">
        <p className="page-badge">Premium Editions</p>

        <h1 className="gradient-text">
          {category === "All" ? "Our Magazines" : `${category} Magazines`}
        </h1>

        <p>
          Explore exclusive magazine editions featuring leadership,
          innovation, startups, and global business insights.
        </p>
      </section>

      {/* CONTENT */}
      <div className="page-container">
        {loading ? (
          <p className="loading-text">Loading magazines...</p>
        ) : magazines.length === 0 ? (
          <div className="empty-state">
            <h2>No Magazines Found</h2>
            <p>No magazines available for this category.</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "28px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {magazines.map((mag) => (
              <div
                key={mag.id}
                style={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                {/* IMAGE */}
                <div style={{ height: "260px", overflow: "hidden" }}>
                  <img
                    src={
                      mag.coverImage && mag.coverImage.trim() !== ""
                        ? mag.coverImage
                        : "/default-magazine.jpg"
                    }
                    alt={mag.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* CONTENT */}
                <div
                  style={{
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--primary)",
                      textTransform: "uppercase",
                    }}
                  >
                    {category === "All" ? "Magazine Edition" : category}
                  </span>

                  <h3
                    style={{
                      fontSize: "22px",
                      marginTop: "10px",
                      marginBottom: "12px",
                      lineHeight: "1.4",
                    }}
                  >
                    {mag.title}
                  </h3>

                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--muted)",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                      flexGrow: 1,
                    }}
                  >
                    {mag.description?.slice(0, 120) ||
                      "No description available"}
                  </p>

                  <Link
                    href={`/magazines/${mag.id}`}
                    style={{
                      display: "inline-block",
                      padding: "12px 18px",
                      background: "var(--primary)",
                      color: "#fff",
                      borderRadius: "10px",
                      fontWeight: 600,
                      textAlign: "center",
                    }}
                  >
                    Read Magazine →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}