"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function InvitePage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    topic: "University / College Talk",
    message: "",
  });

 const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Speaking / Mentorship Inquiry: ${formData.topic} - ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hare Krishna Prabhuji,\n\nName: ${formData.name}\nOrganization: ${formData.organization}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}`
    );
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=hcd.jps@gmail.com&su=${subject}&body=${body}`,
      "_blank"
    );
    setFormSubmitted(true);
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B3E]">
          Inquiries
        </p>
        <h1 className="font-serif-editorial mt-3 text-4xl font-semibold text-[#1C1917] md:text-5xl">
          Invite Hemarūpa Caitanya Dāsa
        </h1>
        <p className="mt-3 text-sm text-[#57534E]">
          For college seminars, corporate sessions, interfaith dialogues, or
          spiritual counselling.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-5 rounded-2xl border border-[#E7E2D8] bg-white p-8 shadow-sm"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#57534E]">
              Your Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Full Name"
              className="w-full rounded-lg border border-[#E7E2D8] bg-[#FAF8F4] px-4 py-2.5 text-sm outline-none focus:border-[#9A6B3E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#57534E]">
              Institution / Organization
            </label>
            <input
              type="text"
              value={formData.organization}
              onChange={(e) =>
                setFormData({ ...formData, organization: e.target.value })
              }
              placeholder="College, Company, or Community"
              className="w-full rounded-lg border border-[#E7E2D8] bg-[#FAF8F4] px-4 py-2.5 text-sm outline-none focus:border-[#9A6B3E]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#57534E]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="you@example.com"
              className="w-full rounded-lg border border-[#E7E2D8] bg-[#FAF8F4] px-4 py-2.5 text-sm outline-none focus:border-[#9A6B3E]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#57534E]">
              Inquiry Type
            </label>
            <select
              value={formData.topic}
              onChange={(e) =>
                setFormData({ ...formData, topic: e.target.value })
              }
              className="w-full rounded-lg border border-[#E7E2D8] bg-[#FAF8F4] px-4 py-2.5 text-sm outline-none focus:border-[#9A6B3E]"
            >
              <option>University / College Talk</option>
              <option>Corporate Workshop</option>
              <option>Bhakti Shastri / Gita Course</option>
              <option>Interfaith Dialogue / Debate</option>
              <option>Personal Guidance / Counselling</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#57534E]">
            Message &amp; Event Details
          </label>
          <textarea
            rows={4}
            required
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Share tentative dates, location, audience size, or your question..."
            className="w-full rounded-lg border border-[#E7E2D8] bg-[#FAF8F4] px-4 py-2.5 text-sm outline-none focus:border-[#9A6B3E]"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-medium text-[#FAF8F4] transition hover:bg-[#9A6B3E]"
        >
          <Send size={16} /> Send Invitation
        </button>

        {formSubmitted && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">
            <CheckCircle2 size={18} />
            Your email client has been opened to send this inquiry to
            hcd.jps@gmail.com.
          </div>
        )}
      </form>
    </section>
  );
}