"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MagazineCard from "./MagazineCard";

type CategoryType =
  | string
  | {
      _id?: string;
      id?: string;
      name: string;
      slug?: string;
      description?: string;
    };

interface Magazine {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  coverImage?: string;
  category?: CategoryType;
  edition?: string;
}

type Props = {
  category?: string;
};

export default function FeaturedMagazines({
  category = "All",
}: Props) {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMagazines();
  }, [category]);

  const fetchMagazines = async () => {
    try {
      setLoading(true);
      setError("");

      let url = "http://localhost:5000/api/magazines";

      if (category !== "All") {
        url += `?category=${encodeURIComponent(category)}`;
      }

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch magazines");
      }

      const data = await response.json();

      const fetchedMagazines = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      setMagazines(fetchedMagazines.slice(0, 6));
    } catch (error: any) {
      console.error("Fetch Magazine Error:", error);
      setError(error.message || "Something went wrong");
      setMagazines([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        padding: "80px 20px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "12px",
              lineHeight: "1.2",
            }}
          >
            Featured{" "}
            <span className="gradient-text">Magazines</span>
          </h2>

          <p
            style={{
              maxWidth: "650px",
              color: "var(--muted)",
              lineHeight: "1.8",
            }}
          >
            Explore premium editions featuring global leaders,
            innovation insights, entrepreneurship stories, and
            future business trends.
          </p>
        </div>

        <Link
          href="/magazines"
          style={{
            padding: "12px 22px",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            fontWeight: 600,
            background: "var(--card)",
            transition: "0.3s ease",
            textDecoration: "none",
            color: "var(--text)",
          }}
        >
          View All →
        </Link>
      </div>

      {/* LOADING */}
      {loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: "28px",
          }}
        >
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              style={{
                height: "380px",
                borderRadius: "20px",
                background: "var(--card)",
                border: "1px solid var(--border)",
                opacity: 0.6,
              }}
            />
          ))}
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
            border: "1px solid red",
            borderRadius: "16px",
          }}
        >
          <h3>Error Loading Magazines</h3>
          <p>{error}</p>
        </div>
      )}

      {/* EMPTY */}
      {!loading && !error && magazines.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 20px",
            border: "1px dashed var(--border)",
            borderRadius: "20px",
            background: "var(--card)",
          }}
        >
          <h3>No magazines found</h3>

          <p
            style={{
              marginTop: "10px",
              color: "var(--muted)",
            }}
          >
            This category is currently empty.
          </p>
        </div>
      )}

      {/* MAGAZINE GRID */}
      {!loading && !error && magazines.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: "28px",
          }}
        >
          {magazines.map((magazine, index) => (
            <MagazineCard
              key={magazine._id || magazine.id || index}
              magazine={magazine}
            />
          ))}
        </div>
      )}
    </section>
  );
}