"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface Article {
  _id: string;
  title: string;
  summary?: string;
}

interface Magazine {
  _id: string;
  title: string;
  description?: string;
  coverImage?: string;
}

interface Blog {
  _id: string;
  title: string;
  summary?: string;
  coverImage?: string;
}

interface News {
  _id: string;
  title: string;
  summary?: string;
  image?: string;
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query")?.trim() || "";

  const [articles, setArticles] = useState<Article[]>([]);
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSearchResults = async (searchTerm: string) => {
    try {
      setLoading(true);

      const encodedQuery = encodeURIComponent(searchTerm);

      const [articlesRes, magazinesRes, blogsRes, newsRes] = await Promise.all([
        fetch(`http://localhost:5000/api/articles?search=${encodedQuery}`),
        fetch(`http://localhost:5000/api/magazines?search=${encodedQuery}`),
        fetch(`http://localhost:5000/api/blogs?search=${encodedQuery}`),
        fetch(`http://localhost:5000/api/news?search=${encodedQuery}`),
      ]);

      const [articlesData, magazinesData, blogsData, newsData] = await Promise.all([
        articlesRes.json(),
        magazinesRes.json(),
        blogsRes.json(),
        newsRes.json(),
      ]);

      setArticles(Array.isArray(articlesData?.data) ? articlesData.data : []);
      setMagazines(Array.isArray(magazinesData?.data) ? magazinesData.data : []);
      setBlogs(Array.isArray(blogsData?.data) ? blogsData.data : []);
      setNews(Array.isArray(newsData?.data) ? newsData.data : []);
    } catch (err) {
      console.error("Search error:", err);

      setArticles([]);
      setMagazines([]);
      setBlogs([]);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      fetchSearchResults(query);
    }
  }, [query]);

  const sectionTitleStyle = {
    fontSize: "32px",
    fontWeight: "800",
    marginBottom: "25px",
    marginTop: "50px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "25px",
  };

  return (
    <section
      style={{
        padding: "100px 40px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <p
          style={{
            color: "var(--primary)",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "10px",
          }}
        >
          Search Results
        </p>

        <h1 className="gradient-text" style={{ fontSize: "48px", fontWeight: "900" }}>
          "{query || "Search"}"
        </h1>
      </div>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading results...</p>
      ) : (
        <>
          {/* ARTICLES */}
          <h2 style={sectionTitleStyle}>Articles</h2>

          {articles.length === 0 ? (
            <p>No articles found</p>
          ) : (
            <div style={gridStyle}>
              {articles.map((article) => (
                <Link key={article._id} href={`/articles/${article._id}`}>
                  <div className="article-card">
                    <div style={{ padding: "25px" }}>
                      <h3 style={{ marginBottom: "12px" }}>
                        {article.title}
                      </h3>
                      <p>
                        {article.summary || "No summary available"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* MAGAZINES */}
          <h2 style={sectionTitleStyle}>Magazines</h2>

          {magazines.length === 0 ? (
            <p>No magazines found</p>
          ) : (
            <div style={gridStyle}>
              {magazines.map((magazine) => (
                <Link key={magazine._id} href={`/magazines/${magazine._id}`}>
                  <div className="magazine-card">
                    <img
                      src={
                        magazine.coverImage?.trim()
                          ? magazine.coverImage
                          : "/placeholder.jpg"
                      }
                      alt={magazine.title}
                      style={{
                        width: "100%",
                        height: "240px",
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ padding: "20px" }}>
                      <h3 style={{ marginBottom: "10px" }}>
                        {magazine.title}
                      </h3>
                      <p>
                        {magazine.description?.slice(0, 100) ||
                          "No description available"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* BLOGS */}
          <h2 style={sectionTitleStyle}>Blogs</h2>

          {blogs.length === 0 ? (
            <p>No blogs found</p>
          ) : (
            <div style={gridStyle}>
              {blogs.map((blog) => (
                <Link key={blog._id} href={`/blogs/${blog._id}`}>
                  <div className="card">
                    <img
                      src={
                        blog.coverImage?.trim()
                          ? blog.coverImage
                          : "/placeholder.jpg"
                      }
                      alt={blog.title}
                      style={{
                        width: "100%",
                        height: "240px",
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ padding: "20px" }}>
                      <h3 style={{ marginBottom: "10px" }}>
                        {blog.title}
                      </h3>
                      <p>
                        {blog.summary || "No summary available"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* NEWS */}
          <h2 style={sectionTitleStyle}>News</h2>

          {news.length === 0 ? (
            <p>No news found</p>
          ) : (
            <div style={gridStyle}>
              {news.map((item) => (
                <Link key={item._id} href={`/news/${item._id}`}>
                  <div className="card">
                    <img
                      src={
                        item.image?.trim()
                          ? item.image
                          : "/placeholder.jpg"
                      }
                      alt={item.title}
                      style={{
                        width: "100%",
                        height: "240px",
                        objectFit: "cover",
                      }}
                    />

                    <div style={{ padding: "20px" }}>
                      <h3 style={{ marginBottom: "10px" }}>
                        {item.title}
                      </h3>
                      <p>
                        {item.summary || "No summary available"}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}