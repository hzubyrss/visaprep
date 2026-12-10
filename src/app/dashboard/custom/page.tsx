"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

export default function CustomInterviewBuilderPage() {
  const router = useRouter();
  const [jobTitle, setJobTitle] = useState("");
  const [industry, setIndustry] = useState("Technology & SaaS");
  const [seniority, setSeniority] = useState("Senior");
  const [requiredSkills, setRequiredSkills] = useState("System Design, TypeScript, PostgreSQL, Leadership");
  const [jobDescription, setJobDescription] = useState("");
  const [interviewType, setInterviewType] = useState("mixed");
  const [difficulty, setDifficulty] = useState("realistic");
  const [language, setLanguage] = useState("en");
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const created = await apiFetch<{ data: { public_id: string } }>("/interviews", {
        method: "POST",
        body: JSON.stringify({
          category_slug: "custom",
          job_title: jobTitle,
          industry,
          seniority,
          required_skills: requiredSkills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          job_description: jobDescription,
          interview_type: interviewType,
          difficulty,
          language,
          duration_minutes: durationMinutes,
          microphone_consent: true,
        }),
      });
      router.push(`/interview/${created.data.public_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate custom interview.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardShell>
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="h-3.5 w-3.5" />
          Dynamic AI Question Generation
        </div>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">Custom Interview Builder</h1>
        <p className="mt-1 text-sm text-slate-600">
          Generate a tailored voice interview directly from your target job title, job description,
          required skills, and seniority — never restricted to static templates.
        </p>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700">Job Title *</label>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Senior Product Manager"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Industry</label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Seniority</label>
              <select
                value={seniority}
                onChange={(e) => setSeniority(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              >
                <option>Entry / Junior</option>
                <option>Mid-Level</option>
                <option>Senior</option>
                <option>Staff / Principal</option>
                <option>Director / VP</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Interview Focus</label>
              <select
                value={interviewType}
                onChange={(e) => setInterviewType(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
              >
                <option value="mixed">Balanced Technical & Behavioral</option>
                <option value="technical">Deep Technical / Case</option>
                <option value="behavioral">Leadership & Behavioral (STAR)</option>
                <option value="executive">Executive Strategy</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Required Skills (comma-separated)
            </label>
            <input
              type="text"
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Job Description / Role Brief *
            </label>
            <textarea
              rows={5}
              required
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job posting responsibilities, qualifications, and team context..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="realistic">Realistic</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Duration</label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value={5}>5 min (1 credit)</option>
                <option value={10}>10 min (2 credits)</option>
                <option value={15}>15 min (2 credits)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {busy ? "Generating Custom Interview..." : "Generate & Launch Voice Interview"}
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
