"use client";

import { useEffect, useState } from "react";

export default function MagazinePreviewPage() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("magazinePreview");

    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (!data) {
    return (
      <div style={{ padding: "30px" }}>
        No preview data found
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h1>{data.title}</h1>

      {data.coverImage && (
        <img
          src={data.coverImage}
          alt="preview"
          style={{
            width: "100%",
            borderRadius: "12px",
            margin: "20px 0",
          }}
        />
      )}

      <p>
        <b>Edition:</b> {data.edition}
      </p>

      <p>
        <b>Status:</b> {data.status}
      </p>

      <hr />

      <p style={{ whiteSpace: "pre-wrap", lineHeight: "1.7" }}>
        {data.description}
      </p>
    </div>
  );
}