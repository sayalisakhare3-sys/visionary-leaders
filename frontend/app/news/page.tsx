"use client";


import LatestNews from "../../components/LatestNews";


export default function NewsPage() {
  return (
    <>
      

      {/* MAIN CONTENT */}
      <main
        style={{
          width: "100%",
          overflow: "hidden",
          paddingTop: "100px",
          paddingBottom: "80px",
        }}
      >
        {/* PAGE HEADER */}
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
            Latest News
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "#666",
            }}
          >
            All latest news updates from our platform
          </p>
        </div>

        {/* NEWS LIST */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <LatestNews />
        </div>
      </main>

      
    </>
  );
}