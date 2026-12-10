"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  GraduationCap,
  Info,
  MessageSquare,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { IsoCountryFlag } from "@/components/CountryFlag";
import {
  getOfficerByVoiceId,
  OfficerSelectorModal,
} from "@/components/wizard/OfficerSelectorModal";
import {
  isWizardFieldEmpty,
  TapFieldRenderer,
  type WizardDestinationCity,
  type WizardField,
  type WizardHomeCountry,
} from "@/components/wizard/TapFieldRenderer";
import { apiFetch } from "@/lib/api";

interface Category {
  id: number;
  slug: string;
  name: string;
  strategy_key: string;
  description?: string;
}

interface Country {
  id: number;
  iso_code: string;
  slug: string;
  name: string;
  flag?: string;
  legal_disclaimer?: string;
  visa_types: {
    id: number;
    code: string;
    slug: string;
    name: string;
    interview_format: string;
    description: string;
  }[];
}

interface CareerField {
  id: number;
  slug: string;
  name: string;
  job_roles: {
    id: number;
    slug: string;
    name: string;
  }[];
}

interface InterviewMode {
  id: number;
  slug: string;
  name: string;
  description: string;
}

interface PracticeLanguageOption {
  code: string;
  name: string;
  native_name?: string;
  is_official_embassy_language?: boolean;
}

interface Questionnaire {
  id: number;
  slug: string;
  title: string;
  description: string;
  version?: string;
  schema: {
    fields: WizardField[];
  };
}

const ALLOWED_CATEGORY_SLUGS = new Set(["visa", "job", "academic", "custom"]);

const VISA_STEPS = [
  { id: 1, label: "Home Country" },
  { id: 2, label: "Destination" },
  { id: 3, label: "Visa Type" },
  { id: 4, label: "Profile" },
  { id: 5, label: "Language & Audio" },
  { id: 6, label: "Review" },
];

function categoryIcon(slug: string) {
  if (slug === "visa") return Globe;
  if (slug === "job") return Briefcase;
  if (slug === "academic") return GraduationCap;
  if (slug === "custom") return Sparkles;
  return MessageSquare;
}

function StartInterviewWizardInner() {
  const router = useRouter();
  const params = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [homeCountries, setHomeCountries] = useState<WizardHomeCountry[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [destinationCities, setDestinationCities] = useState<WizardDestinationCity[]>([]);
  const [careerFields, setCareerFields] = useState<CareerField[]>([]);
  const [modes, setModes] = useState<InterviewMode[]>([]);
  const [practiceLanguages, setPracticeLanguages] = useState<PracticeLanguageOption[]>([]);
  const [languageDisclaimer, setLanguageDisclaimer] = useState<string | null>(null);
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);

  const rawCatParam = params.get("category") || "visa";
  const [selectedCategory, setSelectedCategory] = useState<string>(
    ALLOWED_CATEGORY_SLUGS.has(rawCatParam) ? rawCatParam : "visa"
  );
  const [visaStep, setVisaStep] = useState<number>(1);
  const [homeSearch, setHomeSearch] = useState("");
  const [homeCountryIso, setHomeCountryIso] = useState("PK");
  const [homeCountryName, setHomeCountryName] = useState("Pakistan");

  const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);
  const [selectedVisaTypeId, setSelectedVisaTypeId] = useState<number | null>(null);
  const [selectedFieldId, setSelectedFieldId] = useState<number | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [selectedModeId, setSelectedModeId] = useState<number | null>(null);

  const [panelTitle, setPanelTitle] = useState("");
  const [panelNotes, setPanelNotes] = useState("");
  const [difficulty, setDifficulty] = useState("realistic");
  const [durationMinutes, setDurationMinutes] = useState(10);
  const [language, setLanguage] = useState("en");
  const [voiceName, setVoiceName] = useState("Charon");
  const [officerModalOpen, setOfficerModalOpen] = useState(false);
  const [mediaMode, setMediaMode] = useState<"audio" | "video">("audio");

  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [missingFieldKey, setMissingFieldKey] = useState<string | null>(null);
  const [micConsent, setMicConsent] = useState(true);
  const [recordingConsent, setRecordingConsent] = useState(false);
  const [micTestStatus, setMicTestStatus] = useState<"idle" | "ok" | "error">("idle");
  const [speakerTested, setSpeakerTested] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      apiFetch<{ data: Category[] }>("/interview-categories"),
      apiFetch<{ data: WizardHomeCountry[] }>("/home-countries"),
      apiFetch<{ data: Country[] }>("/countries"),
      apiFetch<{ data: CareerField[] }>("/career-fields"),
      apiFetch<{ data: InterviewMode[] }>("/interview-modes"),
    ])
      .then(([catRes, homeRes, countryRes, fieldRes, modeRes]) => {
        setCategories(
          (catRes.data || []).filter((cat) => ALLOWED_CATEGORY_SLUGS.has(cat.slug))
        );
        const homes = homeRes.data || [];
        setHomeCountries(homes);
        if (homes.length > 0 && !homes.some((h) => h.iso_code === "PK")) {
          setHomeCountryIso(homes[0].iso_code);
          setHomeCountryName(homes[0].name);
        }

        const cList = countryRes.data || [];
        setCountries(cList);
        const usa = cList.find((c) => c.iso_code === "US") || cList[0];
        if (usa) {
          setSelectedCountryId(usa.id);
          const targetVisaSlug = params.get("visa") || "b1-b2";
          const visa = usa.visa_types.find((v) => v.slug === targetVisaSlug) || usa.visa_types[0];
          if (visa) setSelectedVisaTypeId(visa.id);
        }

        const roleSlugParam = params.get("role");
        let matchedField = fieldRes.data?.[0];
        let matchedRole = matchedField?.job_roles?.[0];
        if (roleSlugParam) {
          for (const f of fieldRes.data || []) {
            const r = f.job_roles.find((jr) => jr.slug === roleSlugParam);
            if (r) {
              matchedField = f;
              matchedRole = r;
              break;
            }
          }
        }
        setCareerFields(fieldRes.data || []);
        if (matchedField) setSelectedFieldId(matchedField.id);
        if (matchedRole) setSelectedRoleId(matchedRole.id);

        setModes(modeRes.data || []);
        const realistic = modeRes.data?.find((m) => m.slug === "realistic") || modeRes.data?.[0];
        if (realistic) setSelectedModeId(realistic.id);
      })
      .catch(() => {
        setError("Could not load interview setup catalog. Please verify backend connectivity.");
      });
  }, [params]);

  useEffect(() => {
    if (!selectedCountryId) return;
    apiFetch<{ data: WizardDestinationCity[] }>(`/destination-cities?country_id=${selectedCountryId}`)
      .then((res) => setDestinationCities(res.data || []))
      .catch(() => setDestinationCities([]));
  }, [selectedCountryId]);

  useEffect(() => {
    const query =
      selectedCategory === "visa" && selectedVisaTypeId
        ? `/practice-languages?visa_type_id=${selectedVisaTypeId}`
        : "/practice-languages";
    apiFetch<{ data: PracticeLanguageOption[]; embassy_language_note?: string }>(query)
      .then((res) => {
        const opts = res.data || [];
        setPracticeLanguages(opts);
        setLanguageDisclaimer(res.embassy_language_note || null);
        if (opts.length > 0 && !opts.some((o) => o.code === language)) {
          setLanguage(opts[0].code);
        }
      })
      .catch(() => {
        setPracticeLanguages([{ code: "en", name: "English", is_official_embassy_language: true }]);
      });
  }, [selectedCategory, selectedVisaTypeId, language]);

  useEffect(() => {
    const query =
      selectedCategory === "visa" && selectedVisaTypeId
        ? `/questionnaires?visa_type_id=${selectedVisaTypeId}`
        : `/questionnaires?category_slug=${selectedCategory}`;

    apiFetch<{ data: Questionnaire[] }>(query)
      .then((res) => {
        const q = res.data?.[0] || null;
        setQuestionnaire(q);
        setAnswers((prev) => {
          const seeded: Record<string, unknown> = {};
          for (const field of q?.schema?.fields || []) {
            if (prev[field.key] !== undefined) {
              seeded[field.key] = prev[field.key];
            } else if (field.type === "month_year") {
              seeded[field.key] = { month: "", year: "", not_decided: false };
            } else if (field.type === "searchable_cities") {
              seeded[field.key] = { cities: [], other_city: "" };
            } else if (field.type === "multi_checkbox" || field.type === "multi_country") {
              seeded[field.key] = [];
            }
          }
          return seeded;
        });
      })
      .catch(() => setQuestionnaire(null));
  }, [selectedCategory, selectedVisaTypeId]);

  const currentCountry = countries.find((c) => c.id === selectedCountryId);
  const currentVisa = currentCountry?.visa_types?.find((v) => v.id === selectedVisaTypeId);
  const currentField = careerFields.find((f) => f.id === selectedFieldId);

  const filteredHomeCountries = useMemo(() => {
    const q = homeSearch.trim().toLowerCase();
    if (!q) return homeCountries;
    return homeCountries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso_code.toLowerCase().includes(q) ||
        c.dial_code.includes(q)
    );
  }, [homeCountries, homeSearch]);

  const updateAnswer = (key: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (missingFieldKey === key) {
      setMissingFieldKey(null);
      setError(null);
    }
  };

  const scrollToAndHighlightField = (fieldKey: string) => {
    setMissingFieldKey(fieldKey);
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        const el = document.getElementById(`wizard-field-${fieldKey}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          const focusable = el.querySelector<HTMLElement>(
            "select:not(:disabled), input:not(:disabled), textarea:not(:disabled), button:not(:disabled)",
          );
          focusable?.focus({ preventScroll: true });
        }
      }, 45);
    }
  };

  const validateQuestionnaireStep = (): { key: string; message: string } | null => {
    if (!questionnaire?.schema?.fields) return null;
    for (const field of questionnaire.schema.fields) {
      if (field.required && isWizardFieldEmpty(field, answers[field.key])) {
        return { key: field.key, message: `Please complete "${field.label}".` };
      }
      if (field.conditional_fields?.length) {
        const parentVal = answers[field.key];
        for (const branch of field.conditional_fields) {
          const matched = Array.isArray(parentVal)
            ? parentVal.includes(branch.when_value)
            : String(parentVal ?? "") === branch.when_value;
          if (!matched) continue;
          for (const subField of branch.fields) {
            if (subField.required && isWizardFieldEmpty(subField, answers[subField.key])) {
              return { key: subField.key, message: `Please complete "${subField.label}".` };
            }
          }
        }
      }
    }
    return null;
  };

  const handleVisaStepNext = () => {
    setError(null);
    setMissingFieldKey(null);
    if (visaStep === 1 && !homeCountryName) {
      setError("Please select your home country.");
      return;
    }
    if (visaStep === 2 && !selectedCountryId) {
      setError("Please select your destination country.");
      return;
    }
    if (visaStep === 3 && !selectedVisaTypeId) {
      setError("Please choose your visa category.");
      return;
    }
    if (visaStep === 4) {
      const missing = validateQuestionnaireStep();
      if (missing) {
        setError(missing.message);
        scrollToAndHighlightField(missing.key);
        return;
      }
    }
    setVisaStep((prev) => Math.min(6, prev + 1));
  };

  const runMicTest = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      setMicTestStatus("ok");
    } catch {
      setMicTestStatus("error");
    }
  };

  const runSpeakerTest = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 523.25;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close().catch(() => {});
      }, 280);
      setSpeakerTested(true);
    } catch {
      setSpeakerTested(true);
    }
  };

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMissingFieldKey(null);

    const missing = validateQuestionnaireStep();
    if (missing) {
      setError(missing.message);
      scrollToAndHighlightField(missing.key);
      return;
    }

    setBusy(true);
    try {
      let questionnaireResponseId: number | null = null;
      if (questionnaire) {
        const qResp = await apiFetch<{ data: { id: number } }>(
          `/questionnaires/${questionnaire.id}/responses`,
          {
            method: "POST",
            body: JSON.stringify({ answers }),
          }
        );
        questionnaireResponseId = qResp.data.id;
      }

      const categoryObj = categories.find((c) => c.slug === selectedCategory);
      const created = await apiFetch<{ data: { public_id: string } }>("/interviews", {
        method: "POST",
        body: JSON.stringify({
          interview_category_id: categoryObj?.id,
          category_slug: selectedCategory,
          home_country: homeCountryName,
          home_country_iso: homeCountryIso,
          country_id: selectedCategory === "visa" ? selectedCountryId : null,
          visa_type_id: selectedCategory === "visa" ? selectedVisaTypeId : null,
          career_field_id: selectedCategory === "job" ? selectedFieldId : null,
          job_role_id: selectedCategory === "job" ? selectedRoleId : null,
          title: panelTitle.trim() || undefined,
          custom_input: panelNotes.trim() ? { topic_notes: panelNotes.trim() } : undefined,
          interview_mode_id: selectedModeId,
          questionnaire_response_id: questionnaireResponseId,
          difficulty,
          duration_minutes: durationMinutes,
          language,
          voice_name: voiceName,
          media_mode: mediaMode,
          microphone_consent: micConsent,
          recording_consent: recordingConsent,
          replace_active: true,
        }),
      });

      router.push(`/interview/${created.data.public_id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start interview session.");
    } finally {
      setBusy(false);
    }
  };

  const selectedOfficer = getOfficerByVoiceId(voiceName);

  const renderPreferencesBlock = () => (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
      <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
        Language, Difficulty &amp; Audio
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Practice Language</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            {practiceLanguages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
                {l.native_name && l.native_name !== l.name ? ` (${l.native_name})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Interview Mode</label>
          <select
            value={selectedModeId || ""}
            onChange={(e) => {
              const id = Number(e.target.value);
              setSelectedModeId(id);
              const m = modes.find((x) => x.id === id);
              if (m) setDifficulty(m.slug);
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            {modes
              .filter((m) => m.slug !== "custom")
              .map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Duration</label>
          <select
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
          >
            <option value={5}>5 min (1 credit)</option>
            <option value={10}>10 min (2 credits)</option>
            <option value={15}>15 min (2 credits)</option>
            <option value={25}>25 min (2 credits)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">AI Officer &amp; Voice</label>
          <button
            type="button"
            onClick={() => setOfficerModalOpen(true)}
            className="mt-1.5 flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-left text-sm transition hover:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <img
                src={selectedOfficer.avatar}
                alt={selectedOfficer.name}
                className="h-7 w-7 shrink-0 rounded-full object-cover object-top ring-1 ring-slate-200"
              />
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold text-[#0F172A]">
                  {selectedOfficer.name}
                </span>
                <span className="block truncate text-[10px] font-medium text-[#64748B]">
                  {selectedOfficer.gender} Officer
                </span>
              </span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
          </button>

          <OfficerSelectorModal
            open={officerModalOpen}
            selectedVoiceId={voiceName}
            onSelect={setVoiceName}
            onClose={() => setOfficerModalOpen(false)}
          />
        </div>
      </div>

      {language !== "en" && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <span>
            {languageDisclaimer ||
              "Practice mode note: Most U.S. & UK visa interviews are conducted in English unless an embassy interpreter is approved. Use your selected language to structure clear logic, then rehearse in English too."}
          </span>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setMediaMode("audio")}
          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
            mediaMode === "audio"
              ? "border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A]"
              : "border-slate-200 text-slate-600"
          }`}
        >
          Audio Only (Recommended)
        </button>
        <button
          type="button"
          onClick={() => setMediaMode("video")}
          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
            mediaMode === "video"
              ? "border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A]"
              : "border-slate-200 text-slate-600"
          }`}
        >
          Audio + Local Camera Preview
        </button>
        <button
          type="button"
          onClick={runMicTest}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Mic className="h-3.5 w-3.5 text-[#1E3A8A]" />
          Test Mic
        </button>
        <button
          type="button"
          onClick={runSpeakerTest}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" />
          Test Speakers
        </button>
        {micTestStatus === "ok" && (
          <span className="text-xs font-semibold text-emerald-700">Mic ready</span>
        )}
        {micTestStatus === "error" && (
          <span className="text-xs font-medium text-amber-700">Mic unavailable (text fallback ok)</span>
        )}
        {speakerTested && (
          <span className="text-xs font-semibold text-emerald-700">Speaker tested</span>
        )}
      </div>
    </section>
  );

  const renderConsentAndSubmit = (submitLabel: string) => (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
      <div className="space-y-3 text-xs text-slate-600">
        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            checked={micConsent}
            onChange={(e) => setMicConsent(e.target.checked)}
            required
            className="mt-0.5 rounded border-slate-300 text-[#1E3A8A]"
          />
          <span>
            <strong>Microphone Consent (Required):</strong> I authorize temporary real-time
            microphone streaming for this simulated voice interview and encrypted transcript.
          </span>
        </label>
        <label className="flex items-start gap-2.5">
          <input
            type="checkbox"
            checked={recordingConsent}
            onChange={(e) => setRecordingConsent(e.target.checked)}
            className="mt-0.5 rounded border-slate-300 text-[#1E3A8A]"
          />
          <span>
            <strong>Optional Audio Retention:</strong> Save private playback under my retention
            settings (off by default).
          </span>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
          Short-lived session tokens only &bull; Educational simulator
        </div>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#172E6E] disabled:opacity-60"
        >
          {busy ? "Preparing Session..." : submitLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );

  return (
    <DashboardShell>
      <div className="max-w-4xl">
        <h1 className="text-2xl font-bold text-[#0F172A]">Configure Your AI Interview</h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose your interview track, complete tap-based preparation inputs, and speak live with an
          adaptive AI interviewer.
        </p>

        {/* Category Selector */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = categoryIcon(cat.slug);
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setError(null);
                }}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#1E3A8A] bg-[#1E3A8A]/5 ring-1 ring-[#1E3A8A]"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${active ? "text-[#1E3A8A]" : "text-slate-600"}`} />
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">{cat.name}</div>
                  {cat.description && (
                    <div className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">
                      {cat.description}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleStart} className="mt-6 space-y-6">
          {selectedCategory === "visa" ? (
            <>
              {/* 6-Step Stepper */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {VISA_STEPS.map((st) => {
                    const done = visaStep > st.id;
                    const active = visaStep === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        disabled={st.id > visaStep}
                        onClick={() => {
                          if (st.id <= visaStep) setVisaStep(st.id);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition ${
                          active
                            ? "bg-[#1E3A8A] text-white"
                            : done
                            ? "bg-[#0F766E]/10 text-[#0F766E] hover:bg-[#0F766E]/20"
                            : "bg-slate-50 text-slate-400"
                        }`}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-[10px] font-bold">
                          {done ? <Check className="h-3 w-3" /> : st.id}
                        </span>
                        <span className="truncate">{st.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {visaStep === 1 && (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Step 1 — What is your home country?
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Used to tailor home-ties questions and local context.
                  </p>
                  <div className="relative mt-4">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={homeSearch}
                      onChange={(e) => setHomeSearch(e.target.value)}
                      placeholder="Search home country (e.g. Pakistan, India, UAE)..."
                      className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1E3A8A]"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {filteredHomeCountries.slice(0, 28).map((hc) => {
                      const active = homeCountryIso === hc.iso_code;
                      return (
                        <button
                          key={hc.iso_code}
                          type="button"
                          onClick={() => {
                            setHomeCountryIso(hc.iso_code);
                            setHomeCountryName(hc.name);
                          }}
                          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-[#1E3A8A] bg-[#1E3A8A] text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <IsoCountryFlag code={hc.iso_code} className="h-3.5 w-5" />
                          <span>{hc.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {visaStep === 2 && (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Step 2 — Where are you applying to travel?
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {countries.map((c) => {
                      const active = selectedCountryId === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSelectedCountryId(c.id);
                            setSelectedVisaTypeId(c.visa_types?.[0]?.id || null);
                          }}
                          className={`rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#1E3A8A] bg-[#1E3A8A]/5 ring-1 ring-[#1E3A8A]"
                              : "border-slate-200 bg-white hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <IsoCountryFlag code={c.iso_code} className="h-6 w-9" />
                            <span className="text-xs font-semibold text-slate-500">
                              {c.visa_types.length} {c.visa_types.length === 1 ? "track" : "tracks"}
                            </span>
                          </div>
                          <div className="mt-2 font-bold text-[#0F172A]">{c.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {visaStep === 3 && (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Step 3 — Select Visa Type for {currentCountry?.name}
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(currentCountry?.visa_types || []).map((v) => {
                      const active = selectedVisaTypeId === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVisaTypeId(v.id)}
                          className={`rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#1E3A8A] bg-[#1E3A8A]/5 ring-1 ring-[#1E3A8A]"
                              : "border-slate-200 bg-white hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-[#0F766E]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                              {v.code}
                            </span>
                            {active && <CheckCircle2 className="h-4 w-4 text-[#1E3A8A]" />}
                          </div>
                          <div className="mt-2 text-sm font-bold text-[#0F172A]">{v.name}</div>
                          {v.description && (
                            <p className="mt-1 text-xs text-slate-600">{v.description}</p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {visaStep === 4 && (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-[#0F172A]">
                        Step 4 — {questionnaire?.title || "Tap-Based Preparation Profile"}
                      </h2>
                      <p className="mt-1 text-xs text-slate-500">
                        {questionnaire?.description ||
                          "Tap options below so your AI interviewer stays strictly consistent with your situation."}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      Encrypted v{questionnaire?.version || "3.0.0"}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    {(questionnaire?.schema?.fields || []).map((field) => (
                      <TapFieldRenderer
                        key={field.key}
                        field={field}
                        answers={answers}
                        onChange={updateAnswer}
                        homeCountries={homeCountries}
                        destinationCities={destinationCities}
                        highlightedFieldKey={missingFieldKey}
                      />
                    ))}
                  </div>
                </section>
              )}

              {visaStep === 5 && renderPreferencesBlock()}

              {visaStep === 6 && (
                <div className="space-y-6">
                  <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      Step 6 — Review &amp; Launch Session
                    </h2>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div className="rounded-xl bg-[#F8FAFC] p-3">
                        <dt className="text-xs text-slate-500">Applying From</dt>
                        <dd className="font-semibold text-[#0F172A]">{homeCountryName}</dd>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] p-3">
                        <dt className="text-xs text-slate-500">Destination &amp; Visa</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {currentCountry?.name} &bull; {currentVisa?.name}
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] p-3">
                        <dt className="text-xs text-slate-500">Language &amp; Officer</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {practiceLanguages.find((l) => l.code === language)?.name || language} &bull;{" "}
                          {selectedOfficer.name} ({selectedOfficer.gender})
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] p-3">
                        <dt className="text-xs text-slate-500">Duration &amp; Difficulty</dt>
                        <dd className="font-semibold text-[#0F172A]">
                          {durationMinutes} min &bull; {difficulty}
                        </dd>
                      </div>
                    </dl>
                  </section>

                  {renderConsentAndSubmit("Start Visa Voice Interview")}
                </div>
              )}

              {/* Step Navigation */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={visaStep === 1}
                  onClick={() => {
                    setError(null);
                    setVisaStep((prev) => Math.max(1, prev - 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                {visaStep < 6 && (
                  <button
                    type="button"
                    onClick={handleVisaStepNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E3A8A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#172E6E]"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              {selectedCategory === "job" ? (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                    Career Field &amp; Role
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Career Field</label>
                      <select
                        value={selectedFieldId || ""}
                        onChange={(e) => {
                          const id = Number(e.target.value);
                          setSelectedFieldId(id);
                          const f = careerFields.find((x) => x.id === id);
                          setSelectedRoleId(f?.job_roles?.[0]?.id || null);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      >
                        {careerFields.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Job Role</label>
                      <select
                        value={selectedRoleId || ""}
                        onChange={(e) => setSelectedRoleId(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                      >
                        {(currentField?.job_roles || []).map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>
              ) : (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                    {selectedCategory === "academic"
                      ? "Academic / University Focus"
                      : "Session Focus & Topic"}
                  </h2>
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Interview Title / Goal
                      </label>
                      <input
                        type="text"
                        value={panelTitle}
                        onChange={(e) => setPanelTitle(e.target.value)}
                        placeholder={
                          selectedCategory === "academic"
                            ? "e.g., MSc Computer Science Admissions & Scholarship Interview"
                            : "e.g., General Communication & Clarity Mock Interview"
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Background / Context (Optional)
                      </label>
                      <textarea
                        rows={3}
                        value={panelNotes}
                        onChange={(e) => setPanelNotes(e.target.value)}
                        placeholder="Add your program, panel type, or topics you want the AI interviewer to explore..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                      />
                    </div>
                  </div>
                </section>
              )}

              {questionnaire && (questionnaire.schema?.fields?.length || 0) > 0 && (
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
                    {questionnaire.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">{questionnaire.description}</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {questionnaire.schema.fields.map((field) => (
                      <TapFieldRenderer
                        key={field.key}
                        field={field}
                        answers={answers}
                        onChange={updateAnswer}
                        homeCountries={homeCountries}
                        destinationCities={destinationCities}
                        highlightedFieldKey={missingFieldKey}
                      />
                    ))}
                  </div>
                </section>
              )}

              {renderPreferencesBlock()}
              {renderConsentAndSubmit("Start AI Interview")}
            </>
          )}
        </form>
      </div>
    </DashboardShell>
  );
}

export default function StartInterviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          Loading interview wizard...
        </div>
      }
    >
      <StartInterviewWizardInner />
    </Suspense>
  );
}
