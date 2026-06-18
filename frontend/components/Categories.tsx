"use client";

import { useEffect, useState } from "react";

type Category = {
  _id?: string;
  id?: string;
  name: string;
  slug?: string;
  description?: string;
};

type Props = {
  onSelectCategory?: (category: string) => void;
};

export default function Categories({
  onSelectCategory,
}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selected, setSelected] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/categories"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const data = await response.json();

      const fetchedCategories = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      setCategories(fetchedCategories);
    } catch (error) {
      console.error("Category Fetch Error:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = (category: string) => {
    setSelected(category);
    onSelectCategory?.(category);
  };

  return (
    <section
      style={{
        padding: "90px 40px",
        background:
          "linear-gradient(to bottom, transparent, rgba(37,99,235,0.03))",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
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
          Explore Content
        </p>

        <h2
          className="gradient-text"
          style={{
            fontSize: "42px",
            fontWeight: 800,
          }}
        >
          Browse by Categories
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "15px auto 0",
            fontSize: "17px",
            color: "var(--muted)",
          }}
        >
          Discover insights across business,
          technology, leadership, startups,
          innovation and global affairs.
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <p
          style={{
            textAlign: "center",
            color: "var(--muted)",
          }}
        >
          Loading categories...
        </p>
      )}

      {/* GRID */}
      {!loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "24px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* ALL CATEGORY */}
          <div
            className="category-card"
            onClick={() => handleClick("All")}
            style={{
              background:
                selected === "All"
                  ? "linear-gradient(135deg,#2563eb,#7c3aed)"
                  : "var(--card)",
              color:
                selected === "All"
                  ? "#fff"
                  : "var(--text)",
              padding: "28px",
              borderRadius: "18px",
              textAlign: "center",
              cursor: "pointer",
              border:
                selected === "All"
                  ? "none"
                  : "1px solid var(--border)",
              boxShadow:
                selected === "All"
                  ? "0 15px 35px rgba(37,99,235,0.35)"
                  : "var(--shadow-sm)",
              transition: "0.3s ease",
            }}
          >
            <div
              style={{
                fontSize: "28px",
                marginBottom: "12px",
              }}
            >
              🌍
            </div>

            <h3
              style={{
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              All
            </h3>
          </div>

          {/* DYNAMIC CATEGORIES */}
          {categories.map((category, index) => (
            <div
              className="category-card"
              key={
                category._id ||
                category.id ||
                index
              }
              onClick={() =>
                handleClick(category.name)
              }
              style={{
                background:
                  selected === category.name
                    ? "linear-gradient(135deg,#2563eb,#7c3aed)"
                    : "var(--card)",
                color:
                  selected === category.name
                    ? "#fff"
                    : "var(--text)",
                padding: "28px",
                borderRadius: "18px",
                textAlign: "center",
                cursor: "pointer",
                border:
                  selected === category.name
                    ? "none"
                    : "1px solid var(--border)",
                boxShadow:
                  selected === category.name
                    ? "0 15px 35px rgba(37,99,235,0.35)"
                    : "var(--shadow-sm)",
                transition: "0.3s ease",
              }}
            >
              <div
                style={{
                  fontSize: "28px",
                  marginBottom: "12px",
                }}
              >
                {index % 2 === 0
                  ? "📘"
                  : "🚀"}
              </div>

              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                }}
              >
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}