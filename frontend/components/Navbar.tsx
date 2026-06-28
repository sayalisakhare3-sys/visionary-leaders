"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

import { FiSearch, FiChevronDown } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";

export default function Navbar() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const [search, setSearch] = useState("");
  const [showCategories, setShowCategories] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSearch = () => {
    if (!search.trim()) return;

    router.push(
      `/search?query=${encodeURIComponent(search.trim())}`
    );

    setSearch("");
  };

  const isDark = theme === "dark";
  const isCorporate = theme === "corporate";

  const navBg =
    isDark || isCorporate
      ? "rgba(15,23,42,0.96)"
      : "rgba(255,255,255,0.96)";

  const textColor =
    isDark || isCorporate ? "#ffffff" : "#0f172a";

  const inputBg =
    isDark || isCorporate ? "#1f2937" : "#ffffff";

  const inputBorder =
    isDark || isCorporate
      ? "1px solid #374151"
      : "1px solid #d1d5db";

  const dropdownBg =
    isDark || isCorporate ? "#111827" : "#ffffff";

  const dropdownText =
    isDark || isCorporate ? "#ffffff" : "#0f172a";

  const categories = [
    "All",
    "Business",
    "Technology",
    "Startups",
    "AI",
    "Finance",
    "Leadership",
    "Innovation",
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowCategories(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
        background: navBg,
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* LOGO */}
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
        }}
      >
        <img
          src="/logo.png"
          alt="Visionary Leaders"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/placeholder.jpg";
          }}
          style={{
            width: "58px",
            height: "58px",
            objectFit: "contain",
          }}
        />

        <span
          className="gradient-text"
          style={{
            fontSize: "24px",
            fontWeight: 800,
          }}
        >
          Visionary Leaders
        </span>
      </Link>

      {/* RIGHT SIDE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        {/* NAV LINKS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "22px",
            position: "relative",
          }}
        >
          {[
            { name: "Home", href: "/" },
            { name: "Articles", href: "/articles" },
            { name: "Magazines", href: "/magazines" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              style={{
                color: textColor,
                fontWeight: 500,
                fontSize: "15px",
                textDecoration: "none",
              }}
            >
              {item.name}
            </Link>
          ))}

          {/* CATEGORY DROPDOWN */}
          <div
            ref={dropdownRef}
            style={{ position: "relative" }}
          >
            <button
              onClick={() =>
                setShowCategories(!showCategories)
              }
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "transparent",
                border: "none",
                color: textColor,
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "15px",
              }}
            >
              <BiCategory size={18} />
              Categories
              <FiChevronDown size={16} />
            </button>

            {showCategories && (
              <div
                style={{
                  position: "absolute",
                  top: "48px",
                  left: "0",
                  background: dropdownBg,
                  borderRadius: "14px",
                  minWidth: "240px",
                  overflow: "hidden",
                  boxShadow:
                    "0 20px 40px rgba(0,0,0,0.18)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  zIndex: 2000,
                }}
              >
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/magazines?category=${encodeURIComponent(
                      cat
                    )}`}
                    onClick={() =>
                      setShowCategories(false)
                    }
                    style={{
                      display: "block",
                      padding: "14px 18px",
                      color: dropdownText,
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: 500,
                      borderBottom:
                        "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* SEARCH */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: inputBg,
            border: inputBorder,
            borderRadius: "10px",
            padding: "4px 8px",
          }}
        >
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            onKeyDown={(e) =>
              e.key === "Enter" && handleSearch()
            }
            style={{
              padding: "8px 10px",
              border: "none",
              outline: "none",
              background: "transparent",
              color: textColor,
              width: "170px",
            }}
          />

          <button
            onClick={handleSearch}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "8px",
              background: "#2563eb",
              color: "#fff",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
            }}
          >
            <FiSearch size={18} />
          </button>
        </div>

        {/* THEME */}
        <select
          value={theme}
          onChange={(e) =>
            setTheme(
              e.target.value as
                | "light"
                | "dark"
                | "corporate"
            )
          }
          style={{
            padding: "9px 12px",
            borderRadius: "8px",
            border: inputBorder,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          <option value="light">☀️ Light</option>
          <option value="dark">🌙 Dark</option>
          <option value="corporate">🏢 Corporate</option>
        </select>

        {/* SUBSCRIBE */}
        <Link
          href="/subscribers"
          style={{
            background:
              "linear-gradient(90deg,#2563eb,#7c3aed)",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: "10px",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Subscribe
        </Link>
      </div>
    </nav>
  );
}