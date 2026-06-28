"use client";

import Link from "next/link";

export interface Magazine {
  id?: number;
  _id?: string;
  title: string;
  description?: string;
  edition?: string;
  coverImage?: string;
  category?: {
    id?: number;
    name: string;
    slug?: string;
  };
}

type Props = {
  magazine: Magazine;
};

export default function MagazineCard({
  magazine,
}: Props) {
  if (!magazine) return null;

  const categoryName =
    magazine.category?.name || "General";

  const imageUrl =
    magazine.coverImage &&
    magazine.coverImage.trim() !== ""
      ? magazine.coverImage.startsWith("http")
        ? magazine.coverImage
        : `http://localhost:5000${magazine.coverImage}`
      : "/default-magazine.jpg";

  const magazineId =
    magazine.id || magazine._id;

  return (
    <div
      className="magazine-card"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "20px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative",
        cursor: "pointer",
        boxShadow: "var(--shadow-md)",
        transition: "transform 0.3s ease",
      }}
    >
      {/* IMAGE */}
      <div
        style={{
          position: "relative",
          height: "280px",
          overflow: "hidden",
        }}
      >
        {/* CATEGORY BADGE */}
        <div
          style={{
            position: "absolute",
            top: "14px",
            left: "14px",
            zIndex: 2,
            padding: "8px 14px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: "600",
            backdropFilter: "blur(12px)",
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          {categoryName}
        </div>

        {/* EDITION BADGE */}
        {magazine.edition && (
          <div
            style={{
              position: "absolute",
              bottom: "14px",
              left: "14px",
              zIndex: 2,
              padding: "8px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: "600",
              background: "rgba(15,23,42,0.75)",
              color: "#fff",
              backdropFilter: "blur(8px)",
            }}
          >
            {magazine.edition}
          </div>
        )}

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.65), transparent)",
            zIndex: 1,
          }}
        />

        {/* IMAGE */}
        <img
          src={imageUrl}
          alt={magazine.title}
          onError={(e) => {
            e.currentTarget.src =
              "/default-magazine.jpg";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.4s ease",
          }}
        />
      </div>

      {/* CONTENT */}
      <div
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          flexGrow: 1,
        }}
      >
        <h3
          style={{
            fontSize: "20px",
            fontWeight: "700",
            lineHeight: "1.4",
            minHeight: "56px",
          }}
        >
          {magazine.title}
        </h3>

        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            lineHeight: "1.7",
            minHeight: "80px",
          }}
        >
          {magazine.description?.slice(0, 100) ||
            "Exclusive editorial insights, business intelligence and leadership stories."}
        </p>

        <Link
          href={`/magazines/${magazineId}/read`}
          style={{
            marginTop: "auto",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "14px 18px",
            borderRadius: "12px",
            background: "var(--primary)",
            color: "#fff",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Read Magazine →
        </Link>
      </div>
    </div>
  );
}