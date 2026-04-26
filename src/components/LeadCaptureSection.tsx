"use client";

import { FormEvent, useState } from "react";

type ApiResponse = {
  success: boolean;
  message: string;
};

export function LeadCaptureSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      teamSize: formData.get("teamSize"),
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as ApiResponse;
      setMessage(data.message);

      if (response.ok) {
        event.currentTarget.reset();
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
            Lead Capture
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s plan your workforce upskilling roadmap
          </h2>
          <p className="text-slate-300">
            Share your requirements and our team will connect with a customized
            proposal for your organization.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl bg-white p-6 shadow-lg"
        >
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Name</span>
            <input
              required
              type="text"
              name="name"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-200 focus:ring"
              placeholder="Your full name"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Work Email</span>
            <input
              required
              type="email"
              name="email"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-200 focus:ring"
              placeholder="you@company.com"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Company</span>
            <input
              required
              type="text"
              name="company"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-200 focus:ring"
              placeholder="Company name"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Team Size</span>
            <select
              required
              name="teamSize"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-200 focus:ring"
              defaultValue=""
            >
              <option value="" disabled>
                Select team size
              </option>
              <option value="1-50">1-50</option>
              <option value="51-200">51-200</option>
              <option value="201-1000">201-1000</option>
              <option value="1000+">1000+</option>
            </select>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Submitting..." : "Submit Inquiry"}
          </button>

          {message ? <p className="text-sm text-slate-600">{message}</p> : null}
        </form>
      </div>
    </section>
  );
}
