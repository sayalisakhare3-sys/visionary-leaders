"use client";

import { useState, useEffect } from "react";
import "../styles/newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto-clear messages after 4 seconds
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [message]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubscribe = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("⚠️ Please enter your email.");
      return;
    }

    if (!validateEmail(email)) {
      setMessage("⚠️ Please enter a valid email.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/subscribers",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(
          "✅ Thank you for subscribing!"
        );
        setEmail("");
      } else {
        setMessage(
          data.message || "❌ Subscription failed"
        );
      }
    } catch (error) {
      console.error(error);
      setMessage(
        "❌ Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="subscribe"
      className="newsletter"
    >
      <div className="newsletter-container">
        {/* SMALL LABEL */}
        <p className="newsletter-label">
          Stay Updated
        </p>

        {/* TITLE */}
        <h2 className="newsletter-title">
          Subscribe to Our Newsletter
        </h2>

        {/* SUBTITLE */}
        <p className="newsletter-subtitle">
          Get exclusive access to business
          insights, startup trends,
          leadership stories, and global
          market intelligence delivered
          directly to your inbox.
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubscribe}
          className="newsletter-form"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            disabled={loading}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Subscribing..."
              : "Subscribe"}
          </button>
        </form>

        {/* MESSAGE */}
        {message && (
          <p
            className="newsletter-message"
            style={{
              marginTop: "15px",
              fontWeight: "600",
            }}
          >
            {message}
          </p>
        )}
      </div>
    </section>
  );
}