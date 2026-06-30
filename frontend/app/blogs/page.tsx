"use client";

import LatestBlogs from "../../components/LatestBlogs";

export default function BlogsPage() {
  return (
    <>
      <main
        style={{
          width: "100%",
          overflow: "hidden",
          paddingTop: "100px",
          paddingBottom: "80px",
          background: "#fafafa",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 20px",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 800,
              marginBottom: "10px",
            }}
          >
            Latest Blogs
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "#666",
              maxWidth: "700px",
            }}
          >
            Read the latest insights, stories, and updates from our blog section.
            New articles are published daily and scheduled posts appear automatically at the correct time.
          </p>
        </div>

        {/* BLOG LIST */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <LatestBlogs />
        </div>
      </main>
    </>
  );
}