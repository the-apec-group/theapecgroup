"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  AlertCircle,
  Paperclip,
  X,
} from "lucide-react";

interface CareersFormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  message: string;
}

const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const SUBMISSION_COOLDOWN_MS = 30000;

export default function CareersForm() {
  const [formData, setFormData] = useState<CareersFormData>({
    name: "",
    email: "",
    phone: "",
    department: "",
    message: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastSubmitRef = useRef<number>(0);
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => setSubmitted(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [submitted]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const ext = selectedFile.name.toLowerCase();
      const hasValidExt =
        ext.endsWith(".pdf") || ext.endsWith(".doc") || ext.endsWith(".docx");
      const hasValidMime =
        !selectedFile.type || ALLOWED_MIME_TYPES.includes(selectedFile.type);

      if (!hasValidExt || !hasValidMime) {
        setError("Invalid file format. Please upload a PDF, DOC, or DOCX file.");
        setFile(null);
        e.target.value = "";
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        setError("File size exceeds 5MB limit. Please upload a smaller file.");
        setFile(null);
        e.target.value = "";
        return;
      }
      setError(null);
      setFile(selectedFile);
    } else {
      setFile(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMISSION_COOLDOWN_MS) {
      setError("Please wait a moment before submitting another application.");
      return;
    }

    const formElement = e.target as HTMLFormElement;
    const gotchaValue = (
      formElement.elements.namedItem("_gotcha") as HTMLInputElement
    )?.value;

    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", formData.name.trim());
      data.append("email", formData.email.trim());
      data.append("phone", formData.phone.trim());
      data.append("department", formData.department.trim());
      data.append("message", formData.message.trim());
      data.append("_gotcha", gotchaValue ?? "");
      data.append("_jsToken", "apec-human-v1");
      data.append("_elapsedMs", String(Date.now() - (mountedAtRef.current || Date.now())));
      if (file) data.append("resume", file);

      const response = await fetch("/api/careers", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        lastSubmitRef.current = Date.now();
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          department: "",
          message: "",
        });
        setFile(null);
        formElement.reset();
      } else {
        setError("Failed to submit application. Please try again later.");
      }
    } catch {
      setError("Network error occurred. Please check your connection and try again.");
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
          <label htmlFor="careers-name" className="text-xs font-semibold text-[#111]/75 pl-1">
            Your Name
          </label>
          <input
            id="careers-name"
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
          <label htmlFor="careers-email" className="text-xs font-semibold text-[#111]/75 pl-1">
            Email Address
          </label>
          <input
            id="careers-email"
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

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="careers-phone" className="text-xs font-semibold text-[#111]/75 pl-1">
            Phone Number (optional)
          </label>
          <input
            id="careers-phone"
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
          <label htmlFor="careers-department" className="text-xs font-semibold text-[#111]/75 pl-1">
            Department
          </label>
          <input
            id="careers-department"
            type="text"
            name="department"
            maxLength={100}
            placeholder="e.g., Construction"
            value={formData.department}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="careers-message" className="text-xs font-semibold text-[#111]/75 pl-1">
          Tell us about yourself...
        </label>
        <textarea
          id="careers-message"
          name="message"
          maxLength={3000}
          placeholder="Share your experience and why you want to join us"
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} min-h-32 resize-none`}
          required
        />
      </div>

      {/* File upload */}
      <div className="flex items-center gap-3">
        <label
          htmlFor="resume"
          className="group inline-flex items-center gap-2 border border-[#111]/12 hover:border-[#c62931]/50 bg-white text-[#111]/70 hover:text-[#c62931] text-xs font-bold tracking-wide uppercase px-4 py-3 rounded-xl cursor-pointer transition-all duration-200"
        >
          <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
          Attach Resume
        </label>
        <input
          id="resume"
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
          className="hidden"
        />
        {file ? (
          <div className="flex items-center gap-2 text-xs text-[#111]/75 bg-white border border-[#111]/12 rounded-xl px-3 py-2.5 max-w-[220px]">
            <span className="truncate">{file.name}</span>
            <button
              type="button"
              onClick={() => setFile(null)}
              aria-label={`Remove attached resume ${file.name}`}
              className="shrink-0 text-[#111]/50 hover:text-[#c62931] transition-colors duration-200 p-1"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <span className="text-xs text-[#111]/60 italic">
            PDF or DOC accepted (max 5MB)
          </span>
        )}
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
        {loading ? "Submitting..." : "Submit Application"}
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
            Thank you! Your application has been sent successfully.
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
