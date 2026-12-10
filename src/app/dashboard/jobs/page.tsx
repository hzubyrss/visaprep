"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

interface CareerField {
  id: number;
  slug: string;
  name: string;
  description: string;
  job_roles: {
    id: number;
    slug: string;
    name: string;
    parent_specialty?: string;
    core_competencies?: string[];
  }[];
}

export default function DashboardJobsPage() {
  const [fields, setFields] = useState<CareerField[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: CareerField[] }>("/career-fields")
      .then((res) => setFields(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = fields.filter(
    (f) =>
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.job_roles.some((r) => r.name.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <DashboardShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job Interview Preparation</h1>
          <p className="mt-1 text-sm text-slate-600">
            10 professional career fields with role-specific competencies and STAR behavioral coaching.
          </p>
        </div>
        <Link
          href="/dashboard/custom"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <Sparkles className="h-4 w-4" />
          Custom JD Interview
        </Link>
      </div>

      <div className="mt-5">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search career field or job role (e.g., React, Nurse, SEO, Financial Analyst)..."
          className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-600"
        />
      </div>

      {loading ? (
        <div className="mt-8 text-sm text-slate-500">Loading career catalog...</div>
      ) : (
        <div className="mt-6 space-y-5">
          {filtered.map((field) => (
            <section key={field.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-slate-900">{field.name}</h2>
              <p className="mt-1 text-xs text-slate-500">{field.description}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {field.job_roles.map((role) => (
                  <div
                    key={role.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 p-4"
                  >
                    <div>
                      {role.parent_specialty && (
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          {role.parent_specialty}
                        </div>
                      )}
                      <h3 className="mt-0.5 font-semibold text-slate-900">{role.name}</h3>
                      {role.core_competencies && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {role.core_competencies.slice(0, 3).map((c) => (
                            <span
                              key={c}
                              className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <Link
                      href={`/dashboard/start?category=job&role=${role.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Practice role <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
