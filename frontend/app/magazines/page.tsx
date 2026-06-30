"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import "./../../styles/pages.css";
import "@/styles/magazines.css";

type Category = {
  id: number;
  name: string;
  slug: string;
};

type Magazine = {
  id: number;
  title: string;
  description?: string;
  coverImage?: string;
  slug?: string;
  edition?: string;
  publishDate?: string;
  averageRating?: number;
  totalRatings?: number;
  category?: {
    id: number;
    name: string;
    slug: string;
  };
};

export default function MagazinesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCategory = searchParams.get("category") || "All";

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [loading, setLoading] = useState(false);

  /* IMAGE URL FIX */
  const getImageUrl = (image?: string) => {
    if (!image) return "/default-magazine.jpg";
    if (image.startsWith("http")) return image;
    return `http://localhost:5000${image}`;
  };

  /* FETCH CATEGORIES */
  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      const data = await res.json();

      if (data.success) {
        setCategories(data.data);
      }
    } catch (error) {
      console.error("Fetch categories error:", error);
    }
  };

  /* FETCH MAGAZINES */
  const fetchMagazines = async (category: string) => {
    try {
      setLoading(true);

      let url = "http://localhost:5000/api/magazines";

      if (category && category !== "All") {
        url += `?category=${encodeURIComponent(category)}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (data.success) {
        setMagazines(data.data || []);
      } else {
        setMagazines([]);
      }
    } catch (error) {
      console.error("Fetch magazines error:", error);
      setMagazines([]);
    } finally {
      setLoading(false);
    }
  };

  /* INIT CATEGORIES */
  useEffect(() => {
    fetchCategories();
  }, []);

  /* INIT FROM URL */
  useEffect(() => {
    setSelectedCategory(urlCategory);
    fetchMagazines(urlCategory);
  }, [urlCategory]);

  /* HANDLE CATEGORY CHANGE */
  const handleCategoryChange = (cat: string) => {
    setDropdownOpen(false);

    setSelectedCategory(cat);

    // update URL (VERY IMPORTANT FIX)
    if (cat === "All") {
      router.push("/magazines");
    } else {
      router.push(`/magazines?category=${encodeURIComponent(cat)}`);
    }
  };

  return (
    <>
      {/* HEADER */}
      <section className="page-header">
        <p className="page-badge">Premium Editions</p>

        <h1 className="gradient-text">
          {selectedCategory === "All"
            ? "Our Magazines"
            : `${selectedCategory} Magazines`}
        </h1>

        <p>
          Explore exclusive magazine editions featuring leadership,
          innovation, startups, and global business insights.
        </p>
      </section>

      {/* CATEGORY DROPDOWN */}
      <div className="category-dropdown-wrapper">
        <button
          className="category-dropdown-btn"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          {selectedCategory} ▼
        </button>

        {dropdownOpen && (
          <div className="category-dropdown-menu">
            <div onClick={() => handleCategoryChange("All")}>
              All
            </div>

            {categories.map((cat) => (
              <div
                key={cat.id}
                onClick={() => handleCategoryChange(cat.name)}
              >
                {cat.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MAGAZINES */}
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
              gap: "20px",
              maxWidth: "1500px",
              margin: "0 auto",
            }}
          >
            {magazines.map((mag) => (
              <div
                key={mag.id}
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  background: "#fff",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                }}
              >
                {/* IMAGE */}
                <div style={{ height: "280px", overflow: "hidden" }}>
                  <img
                    src={getImageUrl(mag.coverImage)}
                    alt={mag.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />

                  {mag.edition && (
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: "#2563eb",
                        color: "#fff",
                        padding: "6px 12px",
                        borderRadius: "30px",
                        fontSize: "11px",
                        fontWeight: "700",
                      }}
                    >
                      {mag.edition}
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div
                  style={{
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#2563eb",
                      textTransform: "uppercase",
                    }}
                  >
                    {mag.category?.name || "Magazine"}
                  </span>

                  <h3 style={{ fontSize: "20px", marginTop: "10px" }}>
                    {mag.title}
                  </h3>

                  <p style={{ fontSize: "14px", color: "#64748b" }}>
                    {mag.description?.slice(0, 90) ||
                      "No description available"}
                  </p>

                  <Link
                    href={`/magazines/${mag.id}/read`}
                    style={{
                      marginTop: "auto",
                      padding: "12px 16px",
                      background:
                        "linear-gradient(90deg,#2563eb,#7c3aed)",
                      color: "#fff",
                      borderRadius: "10px",
                      fontWeight: 700,
                      textAlign: "center",
                      textDecoration: "none",
                    }}
                  >
                    📖 Read Magazine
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