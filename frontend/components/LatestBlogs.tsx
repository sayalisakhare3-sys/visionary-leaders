"use client";

import { useEffect, useState } from "react";
import BlogCard from "./BlogCard";

type Blog = {
  _id?: string;
  id?: string;
  title: string;
  summary?: string;
  coverImage?: string;
  author?: string | { name?: string } | null;
  category?: string | { name?: string } | null;
};

export default function LatestBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "http://localhost:5000/api/blogs"
      );

      if (!response.ok) {
        throw new Error(
          `HTTP Error ${response.status}`
        );
      }

      const data = await response.json();

      const fetchedBlogs = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      setBlogs(fetchedBlogs.slice(0, 3));
    } catch (err) {
      console.error("Blog Fetch Error:", err);
      setError("Unable to load blogs");
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        padding: "100px 30px",
        background:
          "linear-gradient(to bottom, transparent, rgba(37,99,235,0.03))",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <p
          style={{
            color: "var(--primary)",
            fontWeight: 700,
            letterSpacing: "2px",
            marginBottom: "10px",
            textTransform: "uppercase",
          }}
        >
          Thought Leadership
        </p>

        <h2
          className="gradient-text"
          style={{
            fontSize: "44px",
            fontWeight: 800,
          }}
        >
          Latest Blogs
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "18px auto 0",
            fontSize: "17px",
            color: "var(--muted)",
          }}
        >
          Read expert opinions, startup strategies,
          leadership perspectives, and industry
          deep dives.
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
            color: "var(--muted)",
          }}
        >
          Loading blogs...
        </p>
      )}

      {/* ERROR */}
      {error && !loading && (
        <p
          style={{
            textAlign: "center",
            color: "red",
          }}
        >
          {error}
        </p>
      )}

      {/* EMPTY */}
      {!loading &&
        !error &&
        blogs.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
            }}
          >
            <h3>No blogs available yet</h3>
          </div>
        )}

      {/* BLOG GRID */}
      {!loading &&
        !error &&
        blogs.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3, 1fr)",
              gap: "28px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {blogs.map((blog, index) => (
              <BlogCard
                key={
                  blog._id ||
                  blog.id ||
                  index
                }
                blog={blog}
              />
            ))}
          </div>
        )}
    </section>
  );
}