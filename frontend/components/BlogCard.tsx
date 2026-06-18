"use client";

import Link from "next/link";

type Blog = {
  _id?: string;
  id?: string;
  title: string;
  summary?: string;
  coverImage?: string;
  author?: string | { name?: string } | null;
  category?: string | { name?: string } | null;
};

type Props = {
  blog: Blog;
};

export default function BlogCard({
  blog,
}: Props) {
  if (!blog) return null;

  const blogId = blog._id || blog.id || "";

  const authorName =
    blog.author &&
    typeof blog.author === "object"
      ? blog.author.name || "Admin"
      : blog.author || "Admin";

  const categoryName =
    blog.category &&
    typeof blog.category === "object"
      ? blog.category.name || "Blog"
      : blog.category || "Blog";

  return (
    <div
      className="blog-card"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "20px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxShadow: "var(--shadow-md)",
      }}
    >
      {/* IMAGE */}
      <div
        style={{
          position: "relative",
          height: "240px",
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
            background:
              "rgba(255,255,255,0.2)",
            color: "#fff",
            border:
              "1px solid rgba(255,255,255,0.2)",
          }}
        >
          {categoryName}
        </div>

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.55), transparent)",
            zIndex: 1,
          }}
        />

        {/* IMAGE */}
        <img
          src={
            blog.coverImage &&
            blog.coverImage.trim() !== ""
              ? blog.coverImage
              : "/placeholder.jpg"
          }
          alt={blog.title || "Blog"}
          onError={(e) => {
            e.currentTarget.src =
              "/placeholder.jpg";
          }}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition:
              "transform 0.4s ease",
          }}
        />
      </div>

      {/* CONTENT */}
      <div
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          gap: "14px",
        }}
      >
        {/* TITLE */}
        <h3
          style={{
            fontSize: "22px",
            fontWeight: "700",
            lineHeight: "1.4",
            color: "var(--text)",
          }}
        >
          {blog.title || "Untitled"}
        </h3>

        {/* SUMMARY */}
        <p
          style={{
            fontSize: "14px",
            color: "var(--muted)",
            lineHeight: "1.7",
            flexGrow: 1,
          }}
        >
          {blog.summary ||
            "No summary available for this blog."}
        </p>

        {/* AUTHOR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
            }}
          />

          <div>
            <p
              style={{
                fontWeight: "600",
                color: "var(--text)",
              }}
            >
              {authorName}
            </p>

            <small
              style={{
                color: "var(--muted)",
              }}
            >
              Contributor
            </small>
          </div>
        </div>

        {/* BUTTON */}
        <Link
          href={`/blogs/${blogId}`}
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
          Read Blog →
        </Link>
      </div>
    </div>
  );
}