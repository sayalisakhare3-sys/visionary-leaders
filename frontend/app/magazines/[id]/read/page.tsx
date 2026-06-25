"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const FlipBookViewer = dynamic(
  () => import("../../../../components/FlipBookViewer"),
  { ssr: false }
);

/* ================= TYPES ================= */
interface Magazine {
  id?: number;
  _id?: string;
  title: string;
  description: string;
  edition: string;
  pdfUrl?: string;
}

export default function ReadMagazinePage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  /* ================= STATE ================= */
  const [magazine, setMagazine] =
    useState<Magazine | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [selectedRating, setSelectedRating] =
    useState(0);

  const [averageRating, setAverageRating] =
    useState(0);

  const [totalRatings, setTotalRatings] =
    useState(0);

  const fetchedRef = useRef(false);

  /* ================= INIT ================= */
  useEffect(() => {
    if (!id || fetchedRef.current) return;

    fetchedRef.current = true;

    fetchMagazine();
    fetchRatings();
  }, [id]);

  /* ================= FETCH MAGAZINE ================= */
  const fetchMagazine = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `http://localhost:5000/api/magazines/${id}`
      );

      if (!res.ok) {
        throw new Error(
          `HTTP Error ${res.status}`
        );
      }

      const data = await res.json();

      if (data?.success && data?.data) {
        setMagazine(data.data);
      } else {
        setError("Magazine not found");
      }
    } catch (err: any) {
      console.error("Magazine Error:", err);
      setError(
        err.message || "Failed to load magazine"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH RATINGS ================= */
  const fetchRatings = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/ratings/${id}`
      );

      const data = await res.json();

      console.log("Ratings API:", data);

      if (data?.success) {
        setAverageRating(
          data.averageRating || 0
        );
        setTotalRatings(
          data.totalRatings || 0
        );
      }
    } catch (error) {
      console.error("Rating fetch error:", error);
    }
  };

  /* ================= SUBMIT RATING ================= */
  const submitRating = async (
    rating: number
  ) => {
    try {
      const magazineId =
        magazine?.id || magazine?._id;

      if (!magazineId) return;

      const res = await fetch(
        `http://localhost:5000/api/ratings/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            rating,
          }),
        }
      );

      const data = await res.json();

      if (data?.success) {
        setSelectedRating(rating);
        fetchRatings(); // refresh analytics
      }
    } catch (error) {
      console.error("Submit rating error:", error);
    }
  };

  /* ================= PDF HELPER ================= */
  const getPdfUrl = (pdfUrl?: string) => {
    if (!pdfUrl) return "";

    if (pdfUrl.startsWith("http")) {
      return pdfUrl;
    }

    if (pdfUrl.startsWith("/uploads")) {
      return `http://localhost:5000${pdfUrl}`;
    }

    return `http://localhost:5000/uploads/magazines/${pdfUrl}`;
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Loading magazine reader...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!magazine) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        <h2>Magazine not found</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1500px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* ================= HEADER ================= */}
      <section style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "44px", fontWeight: "800" }}>
          {magazine.title}
        </h1>

        <p style={{ color: "#666" }}>
          {magazine.description}
        </p>
      </section>

      {/* ================= RATING ================= */}
      <section style={{ textAlign: "center", marginBottom: "40px" }}>
        <h3 style={{ marginBottom: "10px" }}>
          Rate this Magazine
        </h3>

        <div style={{ fontSize: "40px" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => submitRating(star)}
              style={{
                cursor: "pointer",
                color:
                  selectedRating >= star
                    ? "#facc15"
                    : "#d1d5db",
                marginRight: "5px",
              }}
            >
              ★
            </span>
          ))}
        </div>

        <p style={{ marginTop: "10px", color: "#555" }}>
          Average Rating: {averageRating} / 5 (
          {totalRatings} ratings)
        </p>
      </section>

      {/* ================= PDF VIEWER ================= */}
      {magazine.pdfUrl ? (
        <div
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "25px",
          }}
        >
          <FlipBookViewer
            pdfUrl={getPdfUrl(magazine.pdfUrl)}
            title={magazine.title}
            description={magazine.description}
          />
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
          }}
        >
          No PDF Available
        </div>
      )}
    </div>
  );
}