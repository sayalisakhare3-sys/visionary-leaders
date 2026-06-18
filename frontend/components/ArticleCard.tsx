import Link from "next/link";
import "../styles/article-card.css";

interface ArticleCardProps {
  title?: string;
  category?: string;
  summary?: string;
  author?: string;
  image?: string;
  articleId?: string;
}

export default function ArticleCard({
  title = "Untitled Article",
  category = "General",
  summary = "No summary available",
  author = "Admin",
  image,
  articleId,
}: ArticleCardProps) {
  return (
    <div className="article-card">
      {/* IMAGE */}
      <img
        src={
          image && image.trim() !== ""
            ? image
            : "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
        }
        alt={title}
        className="article-image"
        loading="lazy"
      />

      {/* CONTENT */}
      <div className="article-content">
        {/* CATEGORY */}
        <span className="article-category">
          {category}
        </span>

        {/* TITLE */}
        <h3 className="article-title">
          {title}
        </h3>

        {/* SUMMARY */}
        <p className="article-summary">
          {summary}
        </p>

        {/* AUTHOR */}
        <p className="article-author">
          By {author}
        </p>

        {/* LINK */}
        {articleId ? (
          <Link
            href={`/articles/${articleId}`}
            className="read-btn"
          >
            Read More
          </Link>
        ) : (
          <span className="read-btn disabled">
            Read More
          </span>
        )}
      </div>
    </div>
  );
}