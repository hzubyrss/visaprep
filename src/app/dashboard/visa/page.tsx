"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";

interface Country {
  id: number;
  iso_code: string;
  slug: string;
  name: string;
  region: string;
  official_reference_url?: string;
  legal_disclaimer?: string;
  visa_types: {
    id: number;
    code: string;
    slug: string;
    name: string;
    interview_format: string;
    description: string;
    content_version: string;
  }[];
}

export default function DashboardVisaPage() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ data: Country[] }>("/countries")
      .then((res) => setCountries(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Visa Interview Preparation</h1>
        <p className="mt-1 text-sm text-slate-600">
          Select a destination country and visa category. Each country uses its own official-process
          format, questionnaire, and consistency rubric.
        </p>
      </div>

      {loading ? (
        <div className="mt-8 text-sm text-slate-500">Loading visa catalog...</div>
      ) : (
        <div className="mt-6 space-y-6">
          {countries.map((country) => (
            <section key={country.id} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-xs font-bold text-blue-700">
                    {country.iso_code}
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{country.name}</h2>
                    <p className="text-xs text-slate-500">{country.region}</p>
                  </div>
                </div>
                {country.official_reference_url && (
                  <a
                    href={country.official_reference_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-600"
                  >
                    Official Process Info <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {country.visa_types.map((v) => (
                  <div
                    key={v.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                          {v.code}
                        </span>
                        <span className="text-[11px] text-slate-400">v{v.content_version}</span>
                      </div>
                      <h3 className="mt-2 font-semibold text-slate-900">{v.name}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{v.description}</p>
                    </div>
                    <Link
                      href={`/dashboard/start?category=visa&visa=${v.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Practice {v.code} <ArrowRight className="h-3.5 w-3.5" />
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
