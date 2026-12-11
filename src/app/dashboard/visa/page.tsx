"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Globe } from "lucide-react";
import { IsoCountryFlag } from "@/components/CountryFlag";
import { DashboardShell } from "@/components/DashboardShell";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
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
  const [startingLabel, setStartingLabel] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<{ data: Country[] }>("/countries")
      .then((res) => setCountries(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell>
      {startingLabel && <WorkspaceLoader overlay label={startingLabel} />}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Visa Interview Preparation</h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Choose a destination and visa category to begin your simulated interview.
        </p>
      </div>

      {loading ? (
        <WorkspaceLoader label="Loading visa destinations..." />
      ) : (
        <div className="mt-5 space-y-5">
          {countries.map((country) => (
            <section key={country.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-3">
                  <IsoCountryFlag code={country.iso_code} circular className="h-8 w-8" />
                  <div>
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">{country.name}</h2>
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
                    Official Info <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-4 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                {country.visa_types.map((v) => (
                  <div
                    key={v.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200/80 p-4"
                  >
                    <div>
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                        {v.code}
                      </span>
                      <h3 className="mt-2 text-sm font-bold text-slate-900">{v.name}</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-600">{v.description}</p>
                    </div>
                    <Link
                      href={`/dashboard/start?category=visa&visa=${v.slug}`}
                      onClick={() => setStartingLabel(`Opening ${v.code} interview setup...`)}
                      className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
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
