"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pushDataLayerEvent } from "@/lib/analytics";
import { apiFetch } from "@/lib/api";
import { SITE_DOMAIN } from "@/lib/site";

export function DownloadsClient() {
  const [gmail, setGmail] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState("Pakistan");
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const cleaned = gmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError("Please enter the Google Play email (Gmail) signed in on your Android phone.");
      return;
    }

    setBusy(true);
    try {
      const res = await apiFetch<{ message?: string }>("/closed-testers", {
        method: "POST",
        body: JSON.stringify({
          app_scope: "visa_interview",
          gmail: cleaned,
          name: name.trim() || undefined,
          country: country || undefined,
          website_url: honeypot || undefined,
        }),
      });
      pushDataLayerEvent("generate_lead", {
        lead_category: "android_closed_tester",
        country,
      });
      setSubmittedMsg(
        res.message ||
          "Your Google Play Gmail is registered for Closed Tester early access! We will email your official Google Play install link as soon as your invite is activated.",
      );
      setGmail("");
      setName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      <SiteHeader />

      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#64748B]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#2563EB] hover:underline">Home</Link>
          <span className="text-slate-300">/</span>
          <span className="font-semibold text-[#0F172A]">Android App &amp; Mobile Access</span>
        </nav>

        <div className="rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-2xs sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold text-[#1D4ED8]">
            <Smartphone className="h-3.5 w-3.5" />
            Google Play Closed Testing Early Access &bull; Mobile Web Live
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Join VisaPrepAI Android Early Access (Google Play)
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            <strong>VisaPrep AI Interview v1.7.0</strong> is currently in Google Play Closed Testing.
            Submit the <strong>Gmail address signed into Google Play on your Android phone</strong> below
            to become eligible for early Play Store download access—or start practicing immediately in
            your mobile browser on <strong>{SITE_DOMAIN}</strong> today.
          </p>

          {/* Closed Tester Gmail Submission Form */}
          <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF]/65 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E3A8A]">
              <Sparkles className="h-4 w-4 text-[#2563EB]" />
              Step 1: Submit Your Google Play Gmail for Android App Eligibility
            </div>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Google Play only unlocks Closed Testing downloads for pre-approved Gmail accounts. Enter
              your Google Play email and we will add you to the official tester list and email your
              Play Store install link.
            </p>

            {submittedMsg ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <div className="flex items-start gap-2 font-bold">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{submittedMsg}</span>
                </div>
                <div className="mt-3">
                  <Link
                    href="/register"
                    rel="nofollow"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-5 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8]"
                  >
                    Practice Immediately in Mobile Browser While You Wait <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label htmlFor="tester-gmail" className="block text-xs font-bold text-slate-700">
                      Your Google Play Gmail Address *
                    </label>
                    <div className="relative mt-1">
                      <Mail className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-slate-400" />
                      <input
                        id="tester-gmail"
                        type="email"
                        required
                        value={gmail}
                        onChange={(e) => setGmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="h-11 w-full rounded-xl border border-slate-300 bg-white pr-3.5 pl-10 text-sm text-[#0F172A] outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="tester-country" className="block text-xs font-bold text-slate-700">
                      Country
                    </label>
                    <select
                      id="tester-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0F172A] outline-none focus:border-[#2563EB]"
                    >
                      <option value="Pakistan">Pakistan</option>
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="UAE">UAE</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name (optional)"
                    aria-label="Your Name"
                    className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] outline-none focus:border-[#2563EB]"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:opacity-60"
                  >
                    {busy ? "Registering Gmail..." : "Request Google Play Invite"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
              </form>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Need practice today? Full AI simulator works right now in mobile Chrome & Safari",
              "US B1/B2, US F-1, UK, Canada, Australia & Schengen voice simulations",
              "11 supported practice languages with instant Poor / Average / Strong feedback",
              "Your credits & profile sync automatically when you install the Google Play app",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-5 text-slate-700 sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              rel="nofollow"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#2563EB] bg-white px-6 py-2.5 text-sm font-bold text-[#1D4ED8] transition hover:bg-[#EFF6FF]"
            >
              Start Immediately on Mobile Web
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] transition hover:bg-slate-50"
            >
              Watch Sample Walkthroughs
            </Link>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            <span>
              Official Android access is delivered exclusively via Google Play Closed Testing—never
              unverified third-party APK files.
            </span>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
