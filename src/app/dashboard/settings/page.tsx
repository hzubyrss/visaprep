"use client";

import { useEffect, useState } from "react";
import { Clock, Download, Loader2, ShieldAlert, ShieldCheck, XCircle } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { apiFetch, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

interface PendingDeletionRequest {
  public_id: string;
  status: string;
  requested_action: string;
  reason: string | null;
  created_at: string | null;
}

export default function AccountSettingsPage() {
  const { user, refreshUser } = useAuth();
  const [locale, setLocale] = useState("en");
  const [timezone, setTimezone] = useState("UTC");
  const [audioRetentionDays, setAudioRetentionDays] = useState(30);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Admin-Reviewed Account Deactivation / Deletion Request state
  const [pendingRequest, setPendingRequest] = useState<PendingDeletionRequest | null>(null);
  const [requestedAction, setRequestedAction] = useState<"disable" | "delete_or_disable">(
    "disable"
  );
  const [requestReason, setRequestReason] = useState("");
  const [confirmWord, setConfirmWord] = useState("");
  const [submittingRequest, setSubmittingRequest] = useState(false);

  useEffect(() => {
    apiFetch<{
      settings: { locale: string; timezone: string; audio_retention_days: number };
      deletion_request?: PendingDeletionRequest | null;
    }>("/settings")
      .then((res) => {
        setLocale(res.settings.locale || "en");
        setTimezone(res.settings.timezone || "UTC");
        setAudioRetentionDays(res.settings.audio_retention_days ?? 30);
        setPendingRequest(res.deletion_request ?? null);
      })
      .catch(() => {});
  }, []);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    setErrorMsg(null);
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
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : "Could not save settings.");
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

  const submitAdminReviewRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmWord.trim().toUpperCase() !== "REQUEST") return;
    setSubmittingRequest(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await apiFetch<{
        status: string;
        message: string;
        deletion_request: PendingDeletionRequest;
      }>("/settings/deletion-request", {
        method: "POST",
        body: JSON.stringify({
          confirm_delete: "REQUEST",
          requested_action: requestedAction,
          reason: requestReason.trim() || null,
        }),
      });
      setPendingRequest(res.deletion_request);
      setConfirmWord("");
      setStatusMsg(res.message);
    } catch (err) {
      setErrorMsg(
        err instanceof ApiError
          ? err.message
          : "Could not submit your account review request right now."
      );
    } finally {
      setSubmittingRequest(false);
    }
  };

  const cancelAdminReviewRequest = async () => {
    setSubmittingRequest(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await apiFetch<{ message: string }>("/settings/deletion-request", {
        method: "DELETE",
      });
      setPendingRequest(null);
      setStatusMsg(res.message);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : "Could not cancel pending request.");
    } finally {
      setSubmittingRequest(false);
    }
  };

  return (
    <DashboardShell>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Account &amp; Privacy Settings</h1>
          <p className="mt-1 text-sm text-slate-600">
            Control your retention policy, download your full personal data export, or submit an
            account deactivation/deletion request for administrator review.
          </p>
        </div>

        {statusMsg && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {statusMsg}
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {errorMsg}
          </div>
        )}

        <form
          onSubmit={saveSettings}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
            Preferences &amp; Audio Retention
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
                <option value="ur">Urdu</option>
                <option value="hi">Hindi</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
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
            Download all your questionnaires, profiles, encrypted transcripts, assessments,
            consents, and credit ledger entries.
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

        <section className="rounded-2xl border border-amber-200 bg-amber-50/45 p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Request Account Deactivation or Deletion (Admin Review Required)
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-700">
                For account security, billing reconciliation, and affiliate integrity, accounts
                cannot be self-deleted immediately. Submit a review request below and an
                administrator will review your account to disable access or approve permanent
                deletion.
              </p>
            </div>
          </div>

          {pendingRequest ? (
            <div className="mt-5 rounded-2xl border border-amber-300 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  <Clock className="h-3.5 w-3.5" />
                  Pending Administrator Review
                </span>
                <span className="font-mono text-xs font-bold text-slate-600">
                  Ref: {pendingRequest.public_id}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-5 text-slate-600">
                Your request is queued for administrator review. Your account remains accessible
                until an administrator disables or approves deletion of your account.
              </p>
              {pendingRequest.reason && (
                <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700">
                  <strong>Reason submitted:</strong> {pendingRequest.reason}
                </p>
              )}
              <div className="mt-4">
                <button
                  type="button"
                  disabled={submittingRequest}
                  onClick={cancelAdminReviewRequest}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  {submittingRequest ? "Cancelling..." : "Withdraw Review Request"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submitAdminReviewRequest} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-800">
                    Requested Review Outcome
                  </label>
                  <select
                    value={requestedAction}
                    onChange={(e) =>
                      setRequestedAction(e.target.value as "disable" | "delete_or_disable")
                    }
                    className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-sm text-slate-900"
                  >
                    <option value="disable">Disable My Account</option>
                    <option value="delete_or_disable">
                      Request Account Deletion / Deactivation Review
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800">
                    Type <strong>REQUEST</strong> to confirm
                  </label>
                  <input
                    type="text"
                    value={confirmWord}
                    onChange={(e) => setConfirmWord(e.target.value)}
                    placeholder="Type REQUEST"
                    className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Reason for Administrator Review (Optional)
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={requestReason}
                  onChange={(e) => setRequestReason(e.target.value)}
                  placeholder="Optional: e.g., completed my visa interview appointment or taking a break"
                  className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                />
              </div>

              <button
                type="submit"
                disabled={submittingRequest || confirmWord.trim().toUpperCase() !== "REQUEST"}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {submittingRequest ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Submit for Admin Review
                  </>
                )}
              </button>
            </form>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}
