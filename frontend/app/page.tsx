"use client";

import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedMagazines from "../components/FeaturedMagazines";
import LatestArticles from "../components/LatestArticles";
import Categories from "../components/Categories";
import Newsletter from "../components/Newsletter";
import SiteFooter from "../components/SiteFooter";
import LatestBlogs from "../components/LatestBlogs";
import LatestNews from "../components/LatestNews";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const sectionStyle = {
    padding: "60px 20px",
    maxWidth: "1400px",
    margin: "0 auto",
  };

  const titleBlock = (badge: string, title: string, subtitle?: string) => (
    <div style={{ marginBottom: "35px" }}>
      <p
        style={{
          color: "var(--primary)",
          fontWeight: 700,
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginBottom: "10px",
        }}
      >
        {badge}
      </p>

      <h2 style={{ fontSize: "42px", fontWeight: 800, marginBottom: "10px" }}>
        {title}
      </h2>

      {subtitle && (
        <p style={{ color: "var(--muted)", fontSize: "16px" }}>
          {subtitle}
        </p>
      )}
    </div>
  );

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* MAIN CONTENT */}
      <main style={{ width: "100%", overflow: "hidden" }}>
        {/* CATEGORIES */}
        <section style={{ ...sectionStyle, paddingTop: "80px" }}>
          <Categories onSelectCategory={setSelectedCategory} />
        </section>

        {/* FEATURED MAGAZINES */}
        <section style={sectionStyle}>
          {titleBlock(
            "Premium Editions",
            "Featured Magazines",
            "Handpicked editions from our editorial team featuring global leadership, innovation, and business excellence."
          )}

          <FeaturedMagazines category={selectedCategory} />
        </section>

        {/* ARTICLES */}
        <section style={sectionStyle}>
          {titleBlock("Editorial Insights", "Latest Articles")}

          <LatestArticles />
        </section>

        {/* BLOGS */}
        <section style={sectionStyle}>
          {titleBlock("Thought Leadership", "Latest Blogs")}

          <LatestBlogs />
        </section>

        {/* NEWS */}
        <section style={sectionStyle}>
          {titleBlock("Global Headlines", "Latest News")}

          <LatestNews />
        </section>

        {/* NEWSLETTER */}
        <section style={{ ...sectionStyle, paddingBottom: "100px" }}>
          <Newsletter />
        </section>
      </main>

      {/* FOOTER */}
      <SiteFooter />
    </>
  );
}