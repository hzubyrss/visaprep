"use client";

import { useMemo, useState } from "react";
import { Check, Plus, Search, X } from "lucide-react";
import { IsoCountryFlag } from "@/components/CountryFlag";

export interface WizardHomeCountry {
  iso_code: string;
  name: string;
  dial_code: string;
  flag: string;
  is_popular: boolean;
}

export interface WizardDestinationCity {
  id: number;
  name: string;
  state_or_region?: string | null;
  is_popular?: boolean;
}

export interface WizardField {
  key: string;
  label: string;
  step?: string;
  type: string;
  required?: boolean;
  allow_other?: boolean;
  allow_not_decided?: boolean;
  options?: string[];
  placeholder?: string;
  conditional_fields?: {
    when_value: string;
    fields: WizardField[];
  }[];
}

interface TapFieldRendererProps {
  field: WizardField;
  answers: Record<string, unknown>;
  onChange: (key: string, value: unknown) => void;
  homeCountries: WizardHomeCountry[];
  destinationCities: WizardDestinationCity[];
  highlightedFieldKey?: string | null;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getYearOptions(): string[] {
  const start = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(start + i));
}

export function isWizardFieldEmpty(field: WizardField, value: unknown): boolean {
  if (value === null || value === undefined) return true;

  if (field.type === "month_year" && typeof value === "object") {
    const obj = value as { month?: string; year?: string; not_decided?: boolean };
    if (obj.not_decided) return false;
    return !obj.month || !obj.year;
  }

  if (field.type === "searchable_cities" && typeof value === "object") {
    const obj = value as { cities?: string[]; other_city?: string };
    return (obj.cities?.length || 0) === 0 && !(obj.other_city || "").trim();
  }

  if (field.type === "multi_country" && typeof value === "object" && !Array.isArray(value)) {
    const obj = value as { countries?: string[] };
    return (obj.countries?.length || 0) === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  return typeof value === "string" ? value.trim() === "" : false;
}

function SearchableSingleCountry({
  value,
  onSelect,
  homeCountries,
}: {
  value: string;
  onSelect: (countryName: string) => void;
  homeCountries: WizardHomeCountry[];
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? homeCountries.filter(
          (c) => c.name.toLowerCase().includes(q) || c.iso_code.toLowerCase().includes(q)
        )
      : homeCountries;
    return list.slice(0, 18);
  }, [homeCountries, query]);

  return (
    <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search country name..."
          className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#1E3A8A]"
        />
      </div>
      <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
        {filtered.map((c) => {
          const active = value === c.name;
          return (
            <button
              key={c.iso_code}
              type="button"
              onClick={() => onSelect(c.name)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                active
                  ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <IsoCountryFlag code={c.iso_code} className="h-3.5 w-5" />
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MultiCountryPicker({
  value,
  onChange,
  homeCountries,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  homeCountries: WizardHomeCountry[];
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? homeCountries.filter(
          (c) => c.name.toLowerCase().includes(q) || c.iso_code.toLowerCase().includes(q)
        )
      : homeCountries;
    return list.slice(0, 20);
  }, [homeCountries, query]);

  const toggle = (name: string) => {
    if (value.includes(name)) {
      onChange(value.filter((item) => item !== name));
    } else {
      onChange([...value, name]);
    }
  };

  return (
    <div className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => toggle(name)}
              className="inline-flex items-center gap-1 rounded-full bg-[#1E3A8A] px-2.5 py-1 text-xs font-semibold text-white"
            >
              {name}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search visited countries..."
          className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#1E3A8A]"
        />
      </div>
      <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
        {filtered.map((c) => {
          const selected = value.includes(c.name);
          return (
            <button
              key={c.iso_code}
              type="button"
              onClick={() => toggle(c.name)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                selected
                  ? "border-[#1E3A8A] bg-[#1E3A8A]/10 font-semibold text-[#1E3A8A]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <IsoCountryFlag code={c.iso_code} className="h-3.5 w-5" />
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function TapFieldRenderer({
  field,
  answers,
  onChange,
  homeCountries,
  destinationCities,
  highlightedFieldKey,
}: TapFieldRendererProps) {
  const val = answers[field.key];
  const years = useMemo(() => getYearOptions(), []);

  const activeConditionalBranches = useMemo(() => {
    if (!field.conditional_fields?.length) return [];
    return field.conditional_fields.filter((branch) => {
      if (Array.isArray(val)) return val.includes(branch.when_value);
      return String(val ?? "") === branch.when_value;
    });
  }, [field.conditional_fields, val]);

  const renderControl = () => {
    if (field.type === "boolean_conditional") {
      const opts = field.options?.length ? field.options : ["Yes", "No"];
      return (
        <div className="mt-2 flex flex-wrap gap-2">
          {opts.map((opt) => {
            const active = val === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onChange(field.key, opt)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      );
    }

    if (field.type === "select") {
      const opts = field.options || [];
      const current = typeof val === "string" ? val : "";

      if (opts.length > 0 && opts.length <= 6) {
        return (
          <div className="mt-2 space-y-2">
            <div className="flex flex-wrap gap-2">
              {opts.map((opt) => {
                const active = current === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChange(field.key, opt)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {field.allow_other && current === "Other" && (
              <input
                type="text"
                value={typeof answers[`${field.key}_other`] === "string" ? (answers[`${field.key}_other`] as string) : ""}
                onChange={(e) => onChange(`${field.key}_other`, e.target.value)}
                placeholder="Please specify..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
              />
            )}
          </div>
        );
      }

      return (
        <div className="mt-1.5 space-y-2">
          <select
            value={current}
            onChange={(e) => onChange(field.key, e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
          >
            <option value="">Select an option...</option>
            {opts.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {field.allow_other && current === "Other" && (
            <input
              type="text"
              value={typeof answers[`${field.key}_other`] === "string" ? (answers[`${field.key}_other`] as string) : ""}
              onChange={(e) => onChange(`${field.key}_other`, e.target.value)}
              placeholder="Please specify..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
            />
          )}
        </div>
      );
    }

    if (field.type === "multi_checkbox") {
      const selectedList = Array.isArray(val) ? (val as string[]) : [];
      const toggleOption = (opt: string) => {
        if (opt === "None of the Above") {
          onChange(field.key, selectedList.includes(opt) ? [] : [opt]);
          return;
        }
        const withoutNone = selectedList.filter((x) => x !== "None of the Above");
        if (withoutNone.includes(opt)) {
          onChange(field.key, withoutNone.filter((x) => x !== opt));
        } else {
          onChange(field.key, [...withoutNone, opt]);
        }
      };

      return (
        <div className="mt-2 flex flex-wrap gap-2">
          {(field.options || []).map((opt) => {
            const active = selectedList.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                onClick={() => toggleOption(opt)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {active && <Check className="h-3 w-3" />}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (field.type === "month_year") {
      const current =
        typeof val === "object" && val !== null
          ? (val as { month?: string; year?: string; not_decided?: boolean })
          : { month: "", year: "", not_decided: false };

      return (
        <div className="mt-2 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <select
              disabled={Boolean(current.not_decided)}
              value={current.month || ""}
              onChange={(e) =>
                onChange(field.key, { ...current, month: e.target.value, not_decided: false })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-50"
            >
              <option value="">Month</option>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              disabled={Boolean(current.not_decided)}
              value={current.year || ""}
              onChange={(e) =>
                onChange(field.key, { ...current, year: e.target.value, not_decided: false })
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-50"
            >
              <option value="">Year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {field.allow_not_decided !== false && (
            <label className="inline-flex items-center gap-2 text-xs text-slate-600">
              <input
                type="checkbox"
                checked={Boolean(current.not_decided)}
                onChange={(e) =>
                  onChange(field.key, {
                    month: e.target.checked ? "" : current.month || "",
                    year: e.target.checked ? "" : current.year || "",
                    not_decided: e.target.checked,
                  })
                }
                className="rounded border-slate-300 text-[#1E3A8A]"
              />
              <span>Not decided yet</span>
            </label>
          )}
        </div>
      );
    }

    if (field.type === "searchable_cities") {
      const current =
        typeof val === "object" && val !== null
          ? (val as { cities?: string[]; other_city?: string })
          : { cities: [], other_city: "" };
      const selectedCities = current.cities || [];

      const toggleCity = (cityName: string) => {
        const nextCities = selectedCities.includes(cityName)
          ? selectedCities.filter((c) => c !== cityName)
          : [...selectedCities, cityName];
        onChange(field.key, { ...current, cities: nextCities });
      };

      return (
        <div className="mt-2 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
          {destinationCities.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {destinationCities.slice(0, 16).map((c) => {
                const active = selectedCities.includes(c.name);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCity(c.name)}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                      active
                        ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {active && <Check className="h-3 w-3" />}
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={current.other_city || ""}
              onChange={(e) => onChange(field.key, { ...current, other_city: e.target.value })}
              placeholder={
                destinationCities.length > 0
                  ? "Or type another city (optional)..."
                  : "Enter planned destination city or cities..."
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#1E3A8A]"
            />
          </div>
        </div>
      );
    }

    if (field.type === "multi_country") {
      return (
        <MultiCountryPicker
          value={Array.isArray(val) ? (val as string[]) : []}
          onChange={(next) => onChange(field.key, next)}
          homeCountries={homeCountries}
        />
      );
    }

    if (field.type === "searchable_origin_country") {
      return (
        <SearchableSingleCountry
          value={typeof val === "string" ? val : ""}
          onSelect={(countryName) => onChange(field.key, countryName)}
          homeCountries={homeCountries}
        />
      );
    }

    if (field.type === "textarea") {
      return (
        <textarea
          rows={2}
          value={typeof val === "string" ? val : ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.key, e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-[#1E3A8A]"
        />
      );
    }

    return (
      <input
        type={field.type === "number" ? "number" : field.type === "phone" ? "tel" : "text"}
        value={typeof val === "string" ? val : ""}
        placeholder={field.placeholder}
        onChange={(e) => onChange(field.key, e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E3A8A]"
      />
    );
  };

  const isHighlighted = highlightedFieldKey === field.key;

  return (
    <div
      id={`wizard-field-${field.key}`}
      data-field-key={field.key}
      className={`${
        field.type === "textarea" ||
        field.type === "multi_checkbox" ||
        field.type === "multi_country" ||
        field.type === "searchable_cities" ||
        field.conditional_fields?.length
          ? "sm:col-span-2"
          : ""
      } ${
        isHighlighted
          ? "rounded-2xl border-2 border-rose-500 bg-rose-50/75 p-3.5 shadow-sm ring-4 ring-rose-500/15 transition-all"
          : "transition-all"
      }`}
    >
      <label className="block text-sm font-semibold text-[#0F172A]">
        {field.label}
        {field.required && <span className="text-red-500"> *</span>}
      </label>

      {isHighlighted && (
        <div
          role="status"
          className="mt-1.5 inline-flex items-center rounded-lg bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-800"
        >
          Required — please complete this option to continue.
        </div>
      )}

      {renderControl()}

      {activeConditionalBranches.map((branch) => (
        <div
          key={branch.when_value}
          className="mt-3 grid gap-4 rounded-2xl border border-[#1E3A8A]/15 bg-slate-50/80 p-4 sm:grid-cols-2"
        >
          {branch.fields.map((subField) => (
            <TapFieldRenderer
              key={subField.key}
              field={subField}
              answers={answers}
              onChange={onChange}
              homeCountries={homeCountries}
              destinationCities={destinationCities}
              highlightedFieldKey={highlightedFieldKey}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
