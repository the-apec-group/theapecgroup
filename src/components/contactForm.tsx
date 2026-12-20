"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, CheckCircle, AlertCircle } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactFormProps {
  formspreeUrl?: string;
  placeholder?: string;
  buttonLabel?: string;
}

const SUBMISSION_COOLDOWN_MS = 30000;

export default function ContactForm({
  formspreeUrl = "https://formspree.io/f/mqabwyre",
  placeholder = "How can we help you?",
  buttonLabel = "Send Message",
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const lastSubmitRef = useRef<number>(0);
  const mountedAtRef = useRef<number>(0);

  if (mountedAtRef.current === 0 && typeof window !== "undefined") {
    mountedAtRef.current = Date.now();
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMISSION_COOLDOWN_MS) {
      setError("Please wait a moment before submitting another message.");
      return;
    }

    const formElement = e.target as HTMLFormElement;
    const gotchaValue = (
      formElement.elements.namedItem("_gotcha") as HTMLInputElement
    )?.value;

    setLoading(true);
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      formspreeUrl,
      _gotcha: gotchaValue ?? "",
      _jsToken: "apec-human-v1",
      _elapsedMs: Date.now() - (mountedAtRef.current || Date.now()),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        lastSubmitRef.current = Date.now();
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setError("Something went wrong. Please try again or call us directly.");
      }
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `
    w-full bg-[#f7f5f2] border border-[#111]/12 rounded-xl px-4 py-3.5
    text-sm text-[#111] placeholder-[#111]/60
    focus:outline-hidden focus:border-[#c62931] focus-visible:ring-2 focus-visible:ring-[#c62931]/30 focus:bg-white
    transition-all duration-200
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs font-semibold text-[#111]/75 pl-1">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            maxLength={100}
            autoComplete="name"
            placeholder="e.g., John Doe"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-[#111]/75 pl-1">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            maxLength={150}
            autoComplete="email"
            placeholder="e.g., john@example.com"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-xs font-semibold text-[#111]/75 pl-1">
          Phone Number (optional)
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          maxLength={30}
          autoComplete="tel"
          placeholder="e.g., (555) 123-4567"
          value={formData.phone}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs font-semibold text-[#111]/75 pl-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          maxLength={3000}
          placeholder={placeholder}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} min-h-36 resize-none`}
          required
        />
      </div>

      {/* Honeypot for spam protection */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button
        type="submit"
        disabled={loading}
        className="group w-full inline-flex items-center justify-center gap-3 bg-[#c62931] hover:bg-[#a8232a] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm tracking-wide px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_8px_30px_rgba(198,41,49,0.3)] focus-visible:ring-2 focus-visible:ring-[#c62931] focus-visible:ring-offset-2"
      >
        {loading ? "Sending..." : buttonLabel}
        {!loading && (
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/15 group-hover:bg-white/25 transition-colors duration-300">
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        )}
      </button>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-3 border border-green-200 bg-green-50 rounded-xl px-4 py-3"
        >
          <CheckCircle className="w-4 h-4 text-green-600 shrink-0" aria-hidden="true" />
          <p className="text-sm text-green-700 font-medium">
            Thank you! We&apos;ll be in touch within one business day.
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-center gap-3 border border-red-200 bg-red-50 rounded-xl px-4 py-3"
        >
          <AlertCircle className="w-4 h-4 text-[#c62931] shrink-0" aria-hidden="true" />
          <p className="text-sm text-[#c62931] font-medium">{error}</p>
        </div>
      )}
    </form>
  );
}
