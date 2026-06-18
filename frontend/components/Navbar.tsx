"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "../context/ThemeContext";

import { FiSearch } from "react-icons/fi";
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
      ? "rgba(15,23,42,0.95)"
      : "rgba(255,255,255,0.95)";

  const textColor =
    isDark || isCorporate ? "#ffffff" : "#0f172a";

  const inputBg =
    isDark || isCorporate ? "#1f2937" : "#ffffff";

  const inputBorder =
    isDark || isCorporate
      ? "1px solid #374151"
      : "1px solid #d1d5db";

  // Close dropdown on outside click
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

  const categories = [
    "All",
    "Business",
    "Technology",
    "Startups",
    "AI",
    "Finance",
  ];

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
        background: navBg,
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: isDark
          ? "1px solid #1f2937"
          : isCorporate
          ? "1px solid #1e3a8a"
          : "1px solid #e5e7eb",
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
            letterSpacing: "-0.5px",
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
            gap: "18px",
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

          {/* Categories Dropdown Button */}
          <button
            onClick={() =>
              setShowCategories(!showCategories)
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "transparent",
              border: "none",
              color: textColor,
              fontWeight: 500,
              cursor: "pointer",
              fontSize: "15px",
            }}
          >
            <BiCategory size={18} />
            Categories
          </button>

          {/* CATEGORY DROPDOWN */}
          {showCategories && (
            <div
              ref={dropdownRef}
              style={{
                position: "absolute",
                top: "55px",
                left: "50%",
                transform: "translateX(-50%)",
                background: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                minWidth: "220px",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.15)",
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
                    padding: "10px 12px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    color: "#0f172a",
                    fontSize: "14px",
                    fontWeight: 500,
                    transition: "0.2s ease",
                  }}
                >
                  {cat}
                </Link>
              ))}
            </div>
          )}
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

        {/* THEME SELECTOR */}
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
            background: "#fff",
            color: "#0f172a",
            cursor: "pointer",
            fontWeight: 500,
            outline: "none",
          }}
        >
          <option value="light">☀️ Light</option>
          <option value="dark">🌙 Dark</option>
          <option value="corporate">🏢 Corporate</option>
        </select>

        {/* SUBSCRIBE BUTTON */}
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
            boxShadow:
              "0 8px 20px rgba(37,99,235,0.25)",
          }}
        >
          Subscribe
        </Link>
      </div>
    </nav>
  );
}