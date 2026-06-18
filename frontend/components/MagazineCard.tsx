"use client";

import Link from "next/link";

export interface Magazine {
  _id?: string;
  title: string;
  description?: string;
  edition?: string;
  coverImage?: string;
  category?: string | { name: string };
}

type Props = {
  magazine: Magazine;
};

export default function MagazineCard({ magazine }: Props) {
  if (!magazine) return null;

  const categoryName =
    typeof magazine.category === "string"
      ? magazine.category
      : magazine.category?.name || "General";

  const imageUrl =
    magazine.coverImage && magazine.coverImage.trim() !== ""
      ? magazine.coverImage
      : "/default-magazine.jpg";

  const magazineId = magazine._id || "";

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
      {/* IMAGE SECTION */}
      <div
        style={{
          position: "relative",
          height: "320px",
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
          alt={magazine.title || "Magazine"}
          className="magazine-image"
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
            fontSize: "22px",
            fontWeight: "700",
            lineHeight: "1.4",
          }}
        >
          {magazine.title}
        </h3>

        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            lineHeight: "1.7",
          }}
        >
          {magazine.description?.slice(0, 100) ||
            "Exclusive editorial insights, business intelligence and leadership stories."}
        </p>

        <Link
          href={magazineId ? `/magazines/${magazineId}` : "#"}
          style={{
            marginTop: "auto",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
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