"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import { trackContactLead } from "@/lib/analytics";
import { useAuth } from "@/lib/auth-context";

export type ContactCategory =
  | "account_otp"
  | "billing_credits"
  | "privacy_account"
  | "university_partnerships"
  | "editorial_feedback"
  | "general";

const TOPIC_OPTIONS: { value: ContactCategory; label: string; hint: string }[] = [
  {
    value: "account_otp",
    label: "Account & Email OTP Sign-In",
    hint: "Verification code delivery, login help, or profile access",
  },
  {
    value: "billing_credits",
    label: "Practice Credits, Plans & Billing",
    hint: "Subscriptions, credit packs, discount codes, or session credit checks",
  },
  {
    value: "privacy_account",
    label: "Account Review & Privacy Request",
    hint: "Account deactivation/deletion review or personal data inquiries",
  },
  {
    value: "university_partnerships",
    label: "Universities & Study Advising Teams",
    hint: "Cohort packages for international student offices & career centers",
  },
  {
    value: "editorial_feedback",
    label: "Editorial Correction & Product Feedback",
    hint: "Guide updates, feature suggestions, or general questions",
  },
];

function isValidCategory(raw: string | null): raw is ContactCategory {
  return (
    raw === "account_otp" ||
    raw === "billing_credits" ||
    raw === "privacy_account" ||
    raw === "university_partnerships" ||
    raw === "editorial_feedback" ||
    raw === "general"
  );
}

export function ContactFormClient() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<ContactCategory>("account_otp");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceId: string;
    message: string;
    replyEmail: string;
  } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const topicParam = new URLSearchParams(window.location.search).get("topic");
    if (isValidCategory(topicParam)) {
      setCategory(topicParam);
    }
  }, []);

  useEffect(() => {
    if (user) {
      setName((prev) => (prev.trim() === "" && user.name ? user.name : prev));
      setEmail((prev) => (prev.trim() === "" && user.email ? user.email : prev));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address where our team can reply.");
      return;
    }
    if (cleanSubject.length < 3) {
      setError("Please enter a brief subject for your inquiry.");
      return;
    }
    if (cleanMessage.length < 10) {
      setError("Please include at least 10 characters describing how we can help.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string; reference_id: string }>("/contact", {
        method: "POST",
        body: JSON.stringify({
          app_scope: "visa_interview",
          name: cleanName,
          email: cleanEmail,
          category,
          subject: cleanSubject,
          message: cleanMessage,
          website_url: websiteUrl,
        }),
      });

      setSubmittedRef({
        referenceId: res.reference_id,
        message: res.message,
        replyEmail: cleanEmail,
      });
      trackContactLead(category, res.reference_id);
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "We could not submit your message right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-[#F8FAFC] p-7 shadow-xs sm:p-9">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F172A]">
          Message Sent Successfully
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{submittedRef.message}</p>

        <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-xs leading-6 text-slate-700">
          <div>
            <span className="font-semibold text-slate-500">Ticket Reference:</span>{" "}
            <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 font-mono font-bold text-[#1D4ED8]">
              {submittedRef.referenceId}
            </span>
          </div>
          <div className="mt-1">
            <span className="font-semibold text-slate-500">Reply Destination:</span>{" "}
            <span className="font-semibold text-[#0F172A]">{submittedRef.replyEmail}</span>
          </div>
          <div className="mt-1 text-slate-500">
            Support hours: Monday &ndash; Saturday, 09:00 &ndash; 18:00 UTC (typical response under
            24 hours).
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] transition hover:bg-slate-50"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const activeTopic = TOPIC_OPTIONS.find((t) => t.value === category) ?? TOPIC_OPTIONS[0];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#DCE8F8] bg-white p-6 shadow-[0_18px_44px_-16px_rgba(37,99,235,0.14)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            <MessageSquare className="h-3.5 w-3.5" />
            Secure Support &amp; Partnership Form
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
            Send Us a Direct Message
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDFA] px-3 py-1 text-[11px] font-bold text-[#0D9488]">
          <Sparkles className="h-3 w-3" />
          Replies within 1 business day
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium leading-5 text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Hidden honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-url">Website</label>
        <input
          id="contact-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold text-[#0F172A]">
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-3 focus:ring-[#2563EB]/15"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold text-[#0F172A]">
            Your Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email for our reply"
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-3 focus:ring-[#2563EB]/15"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-category" className="block text-xs font-bold text-[#0F172A]">
          Inquiry Department <span className="text-rose-600">*</span>
        </label>
        <select
          id="contact-category"
          value={category}
          onChange={(e) => setCategory(e.target.value as ContactCategory)}
          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 px-3.5 py-2.5 text-sm font-medium text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-3 focus:ring-[#2563EB]/15"
        >
          {TOPIC_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-[11px] text-slate-500">{activeTopic.hint}</p>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className="block text-xs font-bold text-[#0F172A]">
          Subject <span className="text-rose-600">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          maxLength={180}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Brief summary of your question or request"
          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-3 focus:ring-[#2563EB]/15"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <label htmlFor="contact-message" className="block text-xs font-bold text-[#0F172A]">
            Message <span className="text-rose-600">*</span>
          </label>
          <span className="text-[11px] text-slate-400">{message.length}/4000</span>
        </div>
        <textarea
          id="contact-message"
          required
          rows={5}
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 px-3.5 py-3 text-sm leading-6 text-[#0F172A] outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-3 focus:ring-[#2563EB]/15"
        />
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/65 px-4 py-3 text-xs leading-5 text-[#1E3A8A]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
        <span>
          <strong>Privacy Reminder:</strong> Never include passport numbers, national ID numbers,
          DS-160 confirmation barcodes, or bank credentials in support messages.
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs text-slate-500">
          Routed directly to the VisaPrepAI support &amp; partnerships desk.
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
