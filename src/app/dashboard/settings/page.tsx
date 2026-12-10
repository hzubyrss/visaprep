"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function AccountSettingsPage() {
  const { user, logout, refreshUser } = useAuth();
  const router = useRouter();
  const [locale, setLocale] = useState("en");
  const [timezone, setTimezone] = useState("UTC");
  const [audioRetentionDays, setAudioRetentionDays] = useState(30);
  const [confirmDelete, setConfirmDelete] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ settings: { locale: string; timezone: string; audio_retention_days: number } }>(
      "/settings"
    )
      .then((res) => {
        setLocale(res.settings.locale || "en");
        setTimezone(res.settings.timezone || "UTC");
        setAudioRetentionDays(res.settings.audio_retention_days ?? 30);
      })
      .catch(() => {});
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      await apiFetch("/settings", {
        method: "PUT",
        body: JSON.stringify({
          locale,
          timezone,
          audio_retention_days: audioRetentionDays,
        }),
      });
      await refreshUser();
      setStatusMsg("Privacy and account settings updated.");
    } finally {
      setSaving(false);
    }
  };

  const exportMyData = async () => {
    const data = await apiFetch<Record<string, unknown>>("/settings/export");
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `visaprep-export-${user?.public_id || "account"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const deleteMyAccount = async () => {
    if (confirmDelete !== "DELETE") return;
    await apiFetch("/settings/account", {
      method: "DELETE",
      body: JSON.stringify({ confirm_delete: "DELETE" }),
    });
    await logout();
    router.push("/");
  };

  return (
    <DashboardShell>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Account & Privacy Settings</h1>
          <p className="mt-1 text-sm text-slate-600">
            Control your retention policy, download your full personal data export, or permanently
            erase your account.
          </p>
        </div>

        {statusMsg && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {statusMsg}
          </div>
        )}

        <form onSubmit={saveSettings} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
            Preferences & Audio Retention
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">Preferred Language</label>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="hi">Hindi</option>
                <option value="ar">Arabic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Timezone</label>
              <input
                type="text"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                Audio Retention (Days)
              </label>
              <input
                type="number"
                min={0}
                max={365}
                value={audioRetentionDays}
                onChange={(e) => setAudioRetentionDays(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </form>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900">Data Portability (JSON Export)</h2>
          <p className="mt-1 text-xs text-slate-600">
            Download all your questionnaires, profiles, encrypted transcripts, assessments, consents,
            and credit ledger entries.
          </p>
          <button
            type="button"
            onClick={exportMyData}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Download className="h-4 w-4" />
            Export My Data (.json)
          </button>
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50/40 p-6">
          <h2 className="text-base font-bold text-red-900">Delete Account & Erase Interview Data</h2>
          <p className="mt-1 text-xs text-red-800">
            Permanently deletes your profiles, questionnaire answers, private media, and transcripts,
            and anonymizes your account record. Type <strong>DELETE</strong> to confirm.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={confirmDelete}
              onChange={(e) => setConfirmDelete(e.target.value)}
              placeholder="Type DELETE"
              className="rounded-xl border border-red-300 bg-white px-3.5 py-2 text-sm"
            />
            <button
              type="button"
              disabled={confirmDelete !== "DELETE"}
              onClick={deleteMyAccount}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Permanently Delete Account
            </button>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
