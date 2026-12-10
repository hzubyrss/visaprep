"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Edit3,
  Globe,
  GraduationCap,
  Info,
  Languages,
  MessageSquare,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { IsoCountryFlag } from "@/components/CountryFlag";
import { WorkspaceLoader } from "@/components/WorkspaceLoader";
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

interface SavedQuestionnaireResponse {
  id: number;
  questionnaire?: { id: number; slug: string; title: string; version?: string };
  answers: Record<string, unknown>;
  completed_at?: string;
}

interface PastVisaSession {
  public_id: string;
  country?: { id: number; iso_code: string; slug: string; name: string };
  visa_type?: { id: number; code: string; slug: string; name: string };
  mode?: { id: number; slug: string; name: string };
  difficulty?: string;
  language?: string;
  voice_name?: string;
  target_duration_minutes?: number;
}

function formatSavedAnswer(value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if ("not_decided" in obj && obj.not_decided) return "Flexible / Not decided yet";
    if ("month" in obj || "year" in obj) {
      return [obj.month, obj.year].filter(Boolean).join(" / ");
    }
    if ("cities" in obj) {
      const list = Array.isArray(obj.cities) ? [...obj.cities] : [];
      if (obj.other_city) list.push(String(obj.other_city));
      return list.join(", ");
    }
    if ("countries" in obj && Array.isArray(obj.countries)) {
      return obj.countries.join(", ");
    }
    return Object.values(obj).filter(Boolean).join(", ");
  }
  return String(value);
}

const ALLOWED_CATEGORY_SLUGS = new Set(["visa", "job", "academic", "custom"]);

const VISA_STEPS = [
  { id: 1, label: "Home Country" },
  { id: 2, label: "Destination" },
  { id: 3, label: "Visa Type" },
  { id: 4, label: "Profile" },
  { id: 5, label: "Language & Start" },
];

function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  if (slug === "visa") return <Globe className={className} />;
  if (slug === "job") return <Briefcase className={className} />;
  if (slug === "academic") return <GraduationCap className={className} />;
  if (slug === "custom") return <Sparkles className={className} />;
  return <MessageSquare className={className} />;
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
  const [showAllTracks, setShowAllTracks] = useState(false);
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
  const [savedResponses, setSavedResponses] = useState<SavedQuestionnaireResponse[]>([]);
  const [savedProfileMeta, setSavedProfileMeta] = useState<{
    responseId: number;
    questionnaireId: number;
    completedAt?: string;
  } | null>(null);
  const [confirmingSavedProfile, setConfirmingSavedProfile] = useState(false);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const answersModifiedRef = useRef(false);
  const hasChosenEditRef = useRef(false);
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
      apiFetch<{ data: SavedQuestionnaireResponse[] }>("/questionnaires/responses/latest").catch(
        () => ({ data: [] })
      ),
      apiFetch<{ data: PastVisaSession[] }>("/interviews?category_slug=visa").catch(() => ({
        data: [],
      })),
    ])
      .then(([catRes, homeRes, countryRes, fieldRes, modeRes, savedRes, pastVisaRes]) => {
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
        const pastVisaSessions = pastVisaRes.data || [];
        const latestSession = pastVisaSessions[0];
        const targetVisaParam = params.get("visa");

        if (!targetVisaParam && latestSession?.country?.id) {
          const prevCountry = cList.find((c) => c.id === latestSession.country?.id) || cList[0];
          if (prevCountry) {
            setSelectedCountryId(prevCountry.id);
            const prevVisa =
              prevCountry.visa_types.find((v) => v.id === latestSession.visa_type?.id) ||
              prevCountry.visa_types[0];
            if (prevVisa) setSelectedVisaTypeId(prevVisa.id);
          }
          if (latestSession.voice_name) setVoiceName(latestSession.voice_name);
          if (latestSession.language) setLanguage(latestSession.language);
          if (latestSession.difficulty) setDifficulty(latestSession.difficulty);
          if (latestSession.target_duration_minutes) {
            setDurationMinutes(latestSession.target_duration_minutes);
          }
        } else {
          const usa = cList.find((c) => c.iso_code === "US") || cList[0];
          if (usa) {
            setSelectedCountryId(usa.id);
            const targetVisaSlug = targetVisaParam || "b1-b2";
            const visa =
              usa.visa_types.find((v) => v.slug === targetVisaSlug) || usa.visa_types[0];
            if (visa) setSelectedVisaTypeId(visa.id);
          }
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
        const preferredModeId = !targetVisaParam ? latestSession?.mode?.id : undefined;
        const matchedMode =
          (preferredModeId ? modeRes.data?.find((m) => m.id === preferredModeId) : undefined) ||
          modeRes.data?.find((m) => m.slug === "realistic") ||
          modeRes.data?.[0];
        if (matchedMode) setSelectedModeId(matchedMode.id);

        setSavedResponses(savedRes.data || []);
      })
      .catch(() => {
        setError("Could not load interview setup catalog. Please verify backend connectivity.");
      })
      .finally(() => {
        setCatalogLoading(false);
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

        const matchedSaved =
          selectedCategory === "visa" && q
            ? savedResponses.find(
                (r) => r.questionnaire?.id === q.id || r.questionnaire?.slug === q.slug
              ) ||
              savedResponses.find((r) => {
                const keys = (q.schema?.fields || []).map((f) => f.key);
                return keys.some((k) => r.answers && r.answers[k] !== undefined);
              })
            : undefined;

        const savedAnswers = matchedSaved?.answers || {};
        if (matchedSaved && q) {
          setSavedProfileMeta({
            responseId: matchedSaved.id,
            questionnaireId: q.id,
            completedAt: matchedSaved.completed_at,
          });
          if (!answersModifiedRef.current && !hasChosenEditRef.current) {
            setConfirmingSavedProfile(true);
          }
        } else {
          setSavedProfileMeta(null);
        }

        if (
          !answersModifiedRef.current &&
          typeof savedAnswers.home_country === "string" &&
          savedAnswers.home_country
        ) {
          setHomeCountryName(savedAnswers.home_country);
          const matchedHome = homeCountries.find(
            (h) => h.name.toLowerCase() === String(savedAnswers.home_country).toLowerCase()
          );
          if (matchedHome) setHomeCountryIso(matchedHome.iso_code);
        }

        setAnswers((prev) => {
          const seeded: Record<string, unknown> = {};
          for (const field of q?.schema?.fields || []) {
            if (prev[field.key] !== undefined && answersModifiedRef.current) {
              seeded[field.key] = prev[field.key];
            } else if (savedAnswers[field.key] !== undefined) {
              seeded[field.key] = savedAnswers[field.key];
            } else if (prev[field.key] !== undefined) {
              seeded[field.key] = prev[field.key];
            } else if (field.type === "month_year") {
              seeded[field.key] = { month: "", year: "", not_decided: false };
            } else if (field.type === "searchable_cities") {
              seeded[field.key] = { cities: [], other_city: "" };
            } else if (field.type === "multi_checkbox" || field.type === "multi_country") {
              seeded[field.key] = [];
            }
          }
          // Preserve nested conditional subfield answers from saved profile too
          for (const field of q?.schema?.fields || []) {
            for (const branch of field.conditional_fields || []) {
              for (const subField of branch.fields || []) {
                if (savedAnswers[subField.key] !== undefined && seeded[subField.key] === undefined) {
                  seeded[subField.key] = savedAnswers[subField.key];
                }
              }
            }
          }
          return seeded;
        });
      })
      .catch(() => setQuestionnaire(null));
  }, [selectedCategory, selectedVisaTypeId, savedResponses, homeCountries]);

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
    answersModifiedRef.current = true;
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
    setVisaStep((prev) => Math.min(5, prev + 1));
  };

  const handleConfirmSavedProfile = () => {
    setError(null);
    setMissingFieldKey(null);
    const missing = validateQuestionnaireStep();
    if (missing) {
      hasChosenEditRef.current = true;
      setConfirmingSavedProfile(false);
      setVisaStep(4);
      setError(missing.message);
      scrollToAndHighlightField(missing.key);
      return;
    }
    hasChosenEditRef.current = true;
    setConfirmingSavedProfile(false);
    setVisaStep(5);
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
        if (
          !answersModifiedRef.current &&
          savedProfileMeta &&
          savedProfileMeta.questionnaireId === questionnaire.id
        ) {
          questionnaireResponseId = savedProfileMeta.responseId;
        } else {
          const qResp = await apiFetch<{ data: { id: number } }>(
            `/questionnaires/${questionnaire.id}/responses`,
            {
              method: "POST",
              body: JSON.stringify({ answers }),
            }
          );
          questionnaireResponseId = qResp.data.id;
        }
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
            <option value={25}>25 min (3 credits)</option>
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
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8] disabled:opacity-60"
        >
          {busy ? "Preparing Session..." : submitLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );

  const activeCategoryObj =
    categories.find((c) => c.slug === selectedCategory) || categories[0];

  return (
    <DashboardShell>
      <div className="max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[26px]">
              {selectedCategory === "visa" && !showAllTracks
                ? "Configure Your Visa Interview"
                : "Configure Your AI Interview"}
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              {selectedCategory === "visa" && !showAllTracks
                ? "Complete your quick consular profile below and speak live with an AI visa officer."
                : "Choose your interview track, complete tap-based preparation inputs, and speak live with an adaptive AI interviewer."}
            </p>
          </div>
        </div>

        {/* Focused Track Bar (removes other options from top once selected) or 4-Card Switcher */}
        {!showAllTracks ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#BFDBFE] bg-gradient-to-r from-[#EFF6FF] via-[#F8FBFF] to-white px-4.5 py-3.5 shadow-[0_8px_24px_-14px_rgba(37,99,235,0.2)]">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-2xs">
                <CategoryIcon slug={selectedCategory} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-[#0F172A]">
                    {activeCategoryObj?.name ||
                      (selectedCategory === "visa"
                        ? "Visa Interview Preparation"
                        : "Selected Interview Track")}
                  </span>
                  <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#0D9488] ring-1 ring-[#99F6E4]">
                    Active Track
                  </span>
                </div>
                {activeCategoryObj?.description && (
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    {activeCategoryObj.description}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowAllTracks(true)}
              className="shrink-0 cursor-pointer rounded-full border border-[#BFDBFE] bg-white px-3.5 py-1.5 text-xs font-bold text-[#2563EB] transition hover:border-[#2563EB] hover:bg-[#EFF6FF]"
            >
              Switch Track
            </button>
          </div>
        ) : (
          <div className="mt-5 rounded-2xl border border-[#DCE8F8] bg-white p-4 shadow-[0_10px_28px_-14px_rgba(37,99,235,0.12)]">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                Select Interview Track
              </span>
              <button
                type="button"
                onClick={() => setShowAllTracks(false)}
                className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
              >
                Keep {activeCategoryObj?.name || "Current"} &times;
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => {
                const active = selectedCategory === cat.slug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setShowAllTracks(false);
                      setError(null);
                    }}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-[#2563EB] bg-[#EFF6FF]/70 ring-1 ring-[#2563EB]"
                        : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE] hover:bg-[#F8FBFF]"
                    }`}
                  >
                    <CategoryIcon
                      slug={cat.slug}
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        active ? "text-[#2563EB]" : "text-slate-600"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#0F172A]">{cat.name}</div>
                      {cat.description && (
                        <div className="mt-0.5 line-clamp-2 text-[11px] text-[#64748B]">
                          {cat.description}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleStart} className="mt-5 space-y-5">
          {catalogLoading || (selectedCategory === "visa" && savedResponses.length > 0 && !questionnaire) ? (
            <WorkspaceLoader label="Loading your saved visa profile..." />
          ) : selectedCategory === "visa" ? (
            confirmingSavedProfile ? (
              <section className="rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-[0_14px_34px_-16px_rgba(37,99,235,0.16)]">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFF6FF] pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-bold text-[#1D4ED8]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      Saved Visa Profile Found
                    </span>
                    <h2 className="mt-2 text-lg font-extrabold text-[#0F172A]">
                      Confirm Your Previously Entered Visa Information
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      No need to re-type your details for repeat practice. Confirm below to choose
                      your interview language and begin, or click Update Information to make changes.
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Applying From
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 font-bold text-[#0F172A]">
                      <IsoCountryFlag code={homeCountryIso} circular className="h-4.5 w-4.5" />
                      <span>{homeCountryName}</span>
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Destination &amp; Visa
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 font-bold text-[#0F172A]">
                      {currentCountry?.iso_code && (
                        <IsoCountryFlag
                          code={currentCountry.iso_code}
                          circular
                          className="h-4.5 w-4.5"
                        />
                      )}
                      <span className="truncate">
                        {currentCountry?.name || "Destination"} &bull;{" "}
                        {currentVisa?.name || "Visa"}
                      </span>
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Officer &amp; Duration
                    </dt>
                    <dd className="mt-1 font-bold text-[#0F172A]">
                      {selectedOfficer.name} &bull; {durationMinutes} min
                    </dd>
                  </div>
                </dl>

                <div className="mt-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Saved Applicant Profile Summary
                  </div>
                  <dl className="grid gap-2.5 sm:grid-cols-2">
                    {(questionnaire?.schema?.fields || []).map((field) => {
                      const formatted = formatSavedAnswer(answers[field.key]);
                      if (!formatted) return null;
                      return (
                        <div
                          key={field.key}
                          className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5"
                        >
                          <dt className="text-[11px] font-semibold text-[#64748B]">{field.label}</dt>
                          <dd className="mt-0.5 text-xs font-bold text-[#0F172A]">{formatted}</dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      hasChosenEditRef.current = true;
                      setConfirmingSavedProfile(false);
                      setVisaStep(1);
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-bold text-[#0F172A] transition hover:border-[#2563EB] hover:bg-slate-50 sm:text-sm"
                  >
                    <Edit3 className="h-4 w-4 text-[#2563EB]" />
                    Update Information
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmSavedProfile}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#2563EB] px-6 py-2.5 text-xs font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8] sm:text-sm"
                  >
                    Confirm &amp; Choose Language
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </section>
            ) : (
            <>
              {/* 5-Step Stepper */}
              <div className="rounded-2xl border border-[#DCE8F8] bg-white p-3.5 shadow-[0_8px_24px_-14px_rgba(37,99,235,0.1)]">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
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
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold transition ${
                          active
                            ? "bg-[#2563EB] text-white shadow-2xs"
                            : done
                            ? "bg-[#F0FDFA] text-[#0D9488] hover:bg-[#CCFBF1]/60"
                            : "bg-[#F8FAFC] text-slate-400"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                            active
                              ? "bg-white/20 text-white"
                              : done
                              ? "bg-[#0D9488]/15 text-[#0D9488]"
                              : "bg-slate-200/70 text-slate-500"
                          }`}
                        >
                          {done ? <Check className="h-3 w-3" /> : st.id}
                        </span>
                        <span className="truncate">{st.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {visaStep === 1 && (
                <section className="rounded-2xl border border-[#DCE8F8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(37,99,235,0.12)]">
                  <h2 className="text-lg font-extrabold text-[#0F172A]">
                    Step 1 &mdash; What is your home country?
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Used to tailor home-ties questions and local context.
                  </p>
                  <div className="relative mt-4">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={homeSearch}
                      onChange={(e) => setHomeSearch(e.target.value)}
                      placeholder="Search home country (e.g. Pakistan, India, UAE)..."
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/15"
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
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                            active
                              ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                              : "border-[#DCE8F8] bg-[#F8FBFF]/60 text-[#0F172A] hover:border-[#93C5FD] hover:bg-white"
                          }`}
                        >
                          <IsoCountryFlag code={hc.iso_code} circular className="h-4.5 w-4.5" />
                          <span>{hc.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {visaStep === 2 && (
                <section className="rounded-2xl border border-[#DCE8F8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(37,99,235,0.12)]">
                  <h2 className="text-lg font-extrabold text-[#0F172A]">
                    Step 2 &mdash; Where are you applying to travel?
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
                          className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#2563EB] bg-[#EFF6FF]/70 ring-1 ring-[#2563EB]"
                              : "border-[#DCE8F8] bg-white hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <IsoCountryFlag code={c.iso_code} circular className="h-9 w-9" />
                            <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                              {c.visa_types.length} {c.visa_types.length === 1 ? "track" : "tracks"}
                            </span>
                          </div>
                          <div className="mt-2.5 font-extrabold text-[#0F172A]">{c.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {visaStep === 3 && (
                <section className="rounded-2xl border border-[#DCE8F8] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(37,99,235,0.12)]">
                  <h2 className="text-lg font-extrabold text-[#0F172A]">
                    Step 3 &mdash; Select Visa Type for {currentCountry?.name}
                  </h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(currentCountry?.visa_types || []).map((v) => {
                      const active = selectedVisaTypeId === v.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setSelectedVisaTypeId(v.id)}
                          className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#2563EB] bg-[#EFF6FF]/70 ring-1 ring-[#2563EB]"
                              : "border-[#DCE8F8] bg-white hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-bold text-[#0D9488] ring-1 ring-[#99F6E4]">
                              {v.code}
                            </span>
                            {active && <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />}
                          </div>
                          <div className="mt-2 text-sm font-extrabold text-[#0F172A]">{v.name}</div>
                          {v.description && (
                            <p className="mt-1 text-xs text-[#64748B]">{v.description}</p>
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

              {visaStep === 5 && (
                <div className="space-y-5">
                  <section className="rounded-2xl border border-[#DCE8F8] bg-white p-5 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0F172A]">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3 py-1 ring-1 ring-slate-200">
                          <IsoCountryFlag code={homeCountryIso} circular className="h-4 w-4" />
                          {homeCountryName}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[#1D4ED8] ring-1 ring-[#BFDBFE]">
                          {currentCountry?.iso_code && (
                            <IsoCountryFlag
                              code={currentCountry.iso_code}
                              circular
                              className="h-4 w-4"
                            />
                          )}
                          {currentCountry?.name} &bull; {currentVisa?.name}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setVisaStep(4)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit Details
                      </button>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#F8FBFF] to-white p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                        <Languages className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-base font-extrabold text-[#0F172A]">
                          Final Step &mdash; Choose Interview Language
                        </h2>
                        <p className="mt-0.5 text-xs text-[#64748B]">
                          Pick the language to start in. You can switch languages anytime during the
                          live call and your AI officer will adapt professionally without losing track.
                        </p>
                      </div>
                    </div>
                  </section>

                  {renderPreferencesBlock()}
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
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-5 py-2 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                {visaStep < 5 && (
                  <button
                    type="button"
                    onClick={handleVisaStepNext}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full bg-[#2563EB] px-6 py-2 text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition hover:bg-[#1D4ED8]"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </>
            )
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
    <Suspense fallback={<WorkspaceLoader label="Loading your Visa interview setup..." fullScreen />}>
      <StartInterviewWizardInner />
    </Suspense>
  );
}
