"use client";

import { useState } from "react";
import "../../styles/contact.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Simulate API call (replace with backend later)
      await new Promise((resolve) => setTimeout(resolve, 800));

      alert("Message sent successfully! ✔");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("CONTACT FORM ERROR:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <div className="contact-hero-badge">
            Contact • Support • Connect
          </div>

          <h1 className="contact-hero-title">
            Let’s Build Something{" "}
            <span className="gradient-text">Meaningful Together</span>
          </h1>

          <p className="contact-hero-subtitle">
            We’d love to hear from you. Reach out for collaborations,
            feedback, partnerships, or editorial inquiries.
          </p>
        </div>
      </section>

      {/* FORM SECTION */}
      <div className="contact-container">
        <div className="contact-card">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="contact-input"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="contact-input"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="contact-input"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              rows={6}
              placeholder="Your Message"
              className="contact-input"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}