"use client";

import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import {
  Bell,
  BookOpen,
  Check,
  Clock,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Link2,
  Lock,
  LogOut,
  Megaphone,
  Menu,
  Plus,
  QrCode,
  Settings,
  Tag,
  Trash2,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { AffiliateApiError, affiliateClient, formatUsdFromCents } from "@/lib/affiliate-client";
import { AffiliateGa4AnalyticsOverview } from "./AffiliateGa4AnalyticsOverview";
import type {
  AffiliateBrandTheme,
  AffiliateCampaignItem,
  AffiliateCommissionItem,
  AffiliateCouponItem,
  AffiliateLedgerEntryItem,
  AffiliateMarketingMaterialItem,
  AffiliateMaskedCustomerItem,
  AffiliateNotificationItem,
  AffiliateOverviewPayload,
  AffiliatePartnerProfile,
  AffiliatePayoutItem,
  AffiliatePayoutMethodItem,
  AffiliateReferralLinkItem,
} from "@/lib/affiliate-types";

type DashboardSection =
  | "overview"
  | "links"
  | "coupons"
  | "campaigns"
  | "customers"
  | "commissions"
  | "payouts"
  | "materials"
  | "notifications"
  | "settings"
  | "support";

const NAV_ITEMS: Array<{ id: DashboardSection; label: string; icon: React.ElementType }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "links", label: "Referral Links", icon: Link2 },
  { id: "coupons", label: "Coupon Codes", icon: Tag },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "customers", label: "Referred Customers", icon: Users },
  { id: "commissions", label: "Commission History", icon: FileText },
  { id: "payouts", label: "Payouts", icon: Wallet },
  { id: "materials", label: "Marketing Materials", icon: BookOpen },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Account Settings", icon: Settings },
  { id: "support", label: "Support", icon: HelpCircle },
];

export function AffiliateDashboardView({ theme }: { theme: AffiliateBrandTheme }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DashboardSection>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dateRange, setDateRange] = useState<string>("30d");

  const [loading, setLoading] = useState(true);
  const [partner, setPartner] = useState<AffiliatePartnerProfile | null>(null);
  const [overview, setOverview] = useState<AffiliateOverviewPayload | null>(null);

  const [approvedPaths, setApprovedPaths] = useState<Record<string, string>>({});
  const [links, setLinks] = useState<AffiliateReferralLinkItem[]>([]);
  const [campaigns, setCampaigns] = useState<AffiliateCampaignItem[]>([]);
  const [coupons, setCoupons] = useState<AffiliateCouponItem[]>([]);
  const [couponPerms, setCouponPerms] = useState<{
    can_generate: boolean;
    max_active_coupons: number;
    requires_manual_approval: boolean;
    admin_controlled_discount_type: string;
    admin_controlled_discount_value: number;
    admin_controlled_duration_type: string;
  } | null>(null);
  const [customers, setCustomers] = useState<AffiliateMaskedCustomerItem[]>([]);
  const [customerStageFilter, setCustomerStageFilter] = useState<string>("");
  const [commissions, setCommissions] = useState<AffiliateCommissionItem[]>([]);
  const [ledgerEntries, setLedgerEntries] = useState<AffiliateLedgerEntryItem[]>([]);
  const [commissionStatusFilter, setCommissionStatusFilter] = useState<string>("");
  const [payoutMethods, setPayoutMethods] = useState<AffiliatePayoutMethodItem[]>([]);
  const [allowedPayoutTypes, setAllowedPayoutTypes] = useState<string[]>([]);
  const [payouts, setPayouts] = useState<AffiliatePayoutItem[]>([]);
  const [minPayoutCents, setMinPayoutCents] = useState<number>(5000);
  const [materials, setMaterials] = useState<AffiliateMarketingMaterialItem[]>([]);
  const [notifications, setNotifications] = useState<AffiliateNotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [qrPreviewLink, setQrPreviewLink] = useState<AffiliateReferralLinkItem | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [actionBusy, setActionBusy] = useState(false);

  // Forms
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkPath, setNewLinkPath] = useState("/");
  const [newLinkCampaignId, setNewLinkCampaignId] = useState("");
  const [newLinkUtmSource, setNewLinkUtmSource] = useState("");
  const [newLinkUtmMedium, setNewLinkUtmMedium] = useState("");

  const [newCampName, setNewCampName] = useState("");
  const [newCampSource, setNewCampSource] = useState("youtube");
  const [newCampMedium, setNewCampMedium] = useState("video");
  const [newCampNotes, setNewCampNotes] = useState("");

  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponDesc, setNewCouponDesc] = useState("");
  const [newCouponCampId, setNewCouponCampId] = useState("");

  const [methodType, setMethodType] = useState("paypal");
  const [methodEmail, setMethodEmail] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [ibanOrAccount, setIbanOrAccount] = useState("");
  const [swiftBic, setSwiftBic] = useState("");

  const [withdrawUsd, setWithdrawUsd] = useState("");
  const [withdrawMethodId, setWithdrawMethodId] = useState("");
  const [withdrawNotes, setWithdrawNotes] = useState("");

  const [settingsName, setSettingsName] = useState("");
  const [settingsUrl, setSettingsUrl] = useState("");
  const [notifPrefs, setNotifPrefs] = useState<Record<string, boolean>>({});

  const [supportCategory, setSupportCategory] = useState("commissions");
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");

  const showMessage = (type: "ok" | "err", text: string) => {
    setToast({ type, text });
  };

  const refreshOverview = useCallback(
    async (rangeVal: string) => {
      const ov = await affiliateClient.getOverview(rangeVal);
      setOverview(ov);
      setPartner(ov.partner);
      setSettingsName(ov.partner.full_name);
      setSettingsUrl(ov.partner.website_or_social_url);
      setNotifPrefs(ov.partner.notification_preferences || {});
      setUnreadCount(ov.partner.unread_notifications_count || 0);
    },
    [],
  );

  useEffect(() => {
    let active = true;
    async function initOverview() {
      try {
        const ov = await affiliateClient.getOverview(dateRange);
        if (!active) return;
        setOverview(ov);
        setPartner(ov.partner);
        setSettingsName(ov.partner.full_name);
        setSettingsUrl(ov.partner.website_or_social_url);
        setNotifPrefs(ov.partner.notification_preferences || {});
        setUnreadCount(ov.partner.unread_notifications_count || 0);
      } catch (err) {
        if (
          active &&
          err instanceof AffiliateApiError &&
          (err.status === 401 || err.status === 403)
        ) {
          router.replace("/affiliate/login");
          return;
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void initOverview();
    return () => {
      active = false;
    };
  }, [dateRange, router]);

  const loadSectionData = useCallback(
    async (section: DashboardSection) => {
      try {
        if (section === "links") {
          const [lRes, cRes] = await Promise.all([
            affiliateClient.getLinks(),
            affiliateClient.getCampaigns(),
          ]);
          setApprovedPaths(lRes.approved_landing_paths);
          setLinks(lRes.links);
          setCampaigns(cRes.campaigns);
        } else if (section === "campaigns") {
          const cRes = await affiliateClient.getCampaigns();
          setCampaigns(cRes.campaigns);
        } else if (section === "coupons") {
          const [cpRes, cRes] = await Promise.all([
            affiliateClient.getCoupons(),
            affiliateClient.getCampaigns(),
          ]);
          setCoupons(cpRes.coupons);
          setCouponPerms(cpRes.permissions);
          setCampaigns(cRes.campaigns);
        } else if (section === "customers") {
          const custRes = await affiliateClient.getCustomers(customerStageFilter);
          setCustomers(custRes.customers);
        } else if (section === "commissions") {
          const commRes = await affiliateClient.getCommissions(commissionStatusFilter);
          setCommissions(commRes.commissions);
          setLedgerEntries(commRes.ledger_entries);
        } else if (section === "payouts") {
          const [mRes, pRes] = await Promise.all([
            affiliateClient.getPayoutMethods(),
            affiliateClient.getPayouts(),
          ]);
          setAllowedPayoutTypes(mRes.available_method_types);
          setPayoutMethods(mRes.methods);
          setPayouts(pRes.payouts);
          setMinPayoutCents(pRes.min_payout_cents);
        } else if (section === "materials") {
          const matRes = await affiliateClient.getMarketingMaterials();
          setMaterials(matRes.materials);
        } else if (section === "notifications") {
          const nRes = await affiliateClient.getNotifications();
          setNotifications(nRes.notifications);
          setUnreadCount(nRes.unread_count);
        }
      } catch (err) {
        if (err instanceof AffiliateApiError) {
          showMessage("err", err.message);
        }
      }
    },
    [commissionStatusFilter, customerStageFilter],
  );

  useEffect(() => {
    if (loading || activeTab === "overview") return;
    let active = true;
    async function syncTab() {
      await Promise.resolve();
      if (active) {
        await loadSectionData(activeTab);
      }
    }
    void syncTab();
    return () => {
      active = false;
    };
  }, [activeTab, loading, loadSectionData]);

  async function copyText(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showMessage("err", "Unable to copy automatically — please select and copy the text.");
    }
  }

  async function handleLogout() {
    try {
      await affiliateClient.logout();
    } finally {
      router.replace("/affiliate/login");
    }
  }

  async function handleCreateLink(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      await affiliateClient.createLink({
        label: newLinkLabel,
        destination_path: newLinkPath,
        campaign_id: newLinkCampaignId || undefined,
        utm_source: newLinkUtmSource || undefined,
        utm_medium: newLinkUtmMedium || undefined,
      });
      setNewLinkLabel("");
      showMessage("ok", "Tracking link generated!");
      await loadSectionData("links");
    } catch (err) {
      showMessage("err", err instanceof AffiliateApiError ? err.message : "Could not create link.");
    } finally {
      setActionBusy(false);
    }
  }

  async function handleCreateCampaign(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      await affiliateClient.createCampaign({
        name: newCampName,
        utm_source: newCampSource || undefined,
        utm_medium: newCampMedium || undefined,
        notes: newCampNotes || undefined,
      });
      setNewCampName("");
      setNewCampNotes("");
      showMessage("ok", "Campaign created!");
      await loadSectionData("campaigns");
    } catch (err) {
      showMessage(
        "err",
        err instanceof AffiliateApiError ? err.message : "Could not create campaign.",
      );
    } finally {
      setActionBusy(false);
    }
  }

  async function handleCreateCoupon(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      await affiliateClient.createCoupon({
        code: newCouponCode,
        description: newCouponDesc || undefined,
        campaign_id: newCouponCampId || undefined,
      });
      setNewCouponCode("");
      setNewCouponDesc("");
      showMessage("ok", "Promotional coupon created!");
      await loadSectionData("coupons");
    } catch (err) {
      showMessage(
        "err",
        err instanceof AffiliateApiError ? err.message : "Could not create coupon.",
      );
    } finally {
      setActionBusy(false);
    }
  }

  async function handleAddPayoutMethod(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      const details: Record<string, string> =
        methodType === "bank_transfer"
          ? {
              bank_name: bankName,
              account_holder: accountHolder,
              iban_or_account: ibanOrAccount,
              swift_bic: swiftBic,
            }
          : { email: methodEmail };

      await affiliateClient.savePayoutMethod({
        method_type: methodType,
        is_default: true,
        details,
      });
      setMethodEmail("");
      setIbanOrAccount("");
      showMessage("ok", "Encrypted payout method saved!");
      await loadSectionData("payouts");
    } catch (err) {
      showMessage(
        "err",
        err instanceof AffiliateApiError ? err.message : "Could not save payout method.",
      );
    } finally {
      setActionBusy(false);
    }
  }

  async function handleRequestWithdrawal(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      const cents = Math.round(Number(withdrawUsd || 0) * 100);
      const idem = `wd_${partner?.public_id || "aff"}_${cents}_${Date.now()}`;
      const res = await affiliateClient.requestPayout({
        amount_cents: cents,
        payout_method_id: withdrawMethodId || undefined,
        notes: withdrawNotes || undefined,
        idempotency_key: idem,
      });
      setWithdrawUsd("");
      setWithdrawNotes("");
      showMessage("ok", `Withdrawal request ${res.statement_number} submitted!`);
      await Promise.all([loadSectionData("payouts"), refreshOverview(dateRange)]);
    } catch (err) {
      showMessage(
        "err",
        err instanceof AffiliateApiError ? err.message : "Withdrawal request failed.",
      );
    } finally {
      setActionBusy(false);
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      const res = await affiliateClient.updateSettings({
        full_name: settingsName,
        website_or_social_url: settingsUrl,
        notification_preferences: notifPrefs,
      });
      setPartner(res.partner);
      showMessage("ok", "Account settings & notification preferences saved.");
    } catch (err) {
      showMessage("err", err instanceof AffiliateApiError ? err.message : "Update failed.");
    } finally {
      setActionBusy(false);
    }
  }

  async function handleSubmitSupport(e: React.FormEvent) {
    e.preventDefault();
    setActionBusy(true);
    setToast(null);
    try {
      const res = await affiliateClient.submitSupport({
        category: supportCategory,
        subject: supportSubject,
        message: supportMessage,
      });
      setSupportSubject("");
      setSupportMessage("");
      showMessage("ok", `Support ticket ${res.ticket_ref} submitted!`);
    } catch (err) {
      showMessage("err", err instanceof AffiliateApiError ? err.message : "Could not send message.");
    } finally {
      setActionBusy(false);
    }
  }

  if (loading || !partner) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-bold text-slate-600">
        Loading {theme.brandName} Partner Dashboard...
      </div>
    );
  }

  const cards = overview?.cards;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-[#0F172A] lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-[#0F172A] text-white lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black text-white ${theme.primaryBgClass}`}
          >
            {theme.tenant === "galkar" ? "GK" : "VP"}
          </span>
          <div>
            <div className="text-sm font-extrabold">{theme.brandName} Partners</div>
            <div className="text-[11px] text-slate-400">
              {partner.affiliate_code ? `ID: ${partner.affiliate_code}` : "Pending Review"}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setToast(null);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition ${
                  active
                    ? `${theme.primaryBgClass} text-white shadow-sm`
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === "notifications" && unreadCount > 0 && (
                  <span className="rounded-full bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-black text-[#0F172A]">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="truncate text-xs font-bold text-white">{partner.full_name}</div>
          <div className="truncate text-[11px] text-slate-400">{partner.email}</div>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header & Drawer */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-[#0F172A] px-4 text-white lg:hidden">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black ${theme.primaryBgClass}`}
          >
            {theme.tenant === "galkar" ? "GK" : "VP"}
          </span>
          <span className="text-sm font-extrabold">{theme.brandName} Partner Portal</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-1.5 hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-slate-800 bg-[#0F172A] p-3 text-white lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                    setToast(null);
                  }}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                    activeTab === item.id ? `${theme.primaryBgClass} text-white` : "text-slate-300"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 py-2 text-xs font-bold text-slate-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Application Approval Status Banner */}
          {!partner.is_approved && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 sm:text-sm">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-extrabold">
                  {partner.status === "rejected"
                    ? "Application Not Approved"
                    : "Application Pending Manual Administrator Approval"}
                </p>
                <p className="mt-1 text-amber-800">
                  {partner.status === "rejected"
                    ? partner.status_reason ||
                      "Your partner application was not approved during review."
                    : "Our partnerships team is reviewing your promotional channels. Active referral links, QR codes, coupons, and withdrawals unlock automatically as soon as your account is approved."}
                </p>
              </div>
            </div>
          )}

          {toast && (
            <div
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-bold sm:text-sm ${
                toast.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              <span>{toast.text}</span>
              <button type="button" onClick={() => setToast(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* TAB 1: GOOGLE ANALYTICS 4 STYLE TABBED CHARTS & GRAPHS OVERVIEW */}
          {activeTab === "overview" && overview && (
            <AffiliateGa4AnalyticsOverview
              theme={theme}
              partner={partner}
              overview={overview}
              dateRange={dateRange}
              onChangeDateRange={setDateRange}
              copiedKey={copiedKey}
              onCopyLink={(url) => void copyText("default_url", url)}
              onNavigateSection={(sec) => setActiveTab(sec)}
            />
          )}

          {/* TAB 2: REFERRAL LINKS & QR CODES */}
          {activeTab === "links" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Referral Links &amp; QR Generator</h1>
                <p className="text-xs text-slate-500">
                  Deep-link directly to approved {theme.brandName} pages with full UTM preservation
                  and downloadable SVG QR codes.
                </p>
              </div>

              {partner.is_approved && (
                <form
                  onSubmit={(e) => void handleCreateLink(e)}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <h2 className="text-sm font-extrabold">Create Custom Destination Link</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newLinkLabel}
                      onChange={(e) => setNewLinkLabel(e.target.value)}
                      placeholder="Link label (e.g. YouTube Bio Pricing Link)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                    <select
                      value={newLinkPath}
                      onChange={(e) => setNewLinkPath(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                    >
                      {Object.entries(approvedPaths).map(([p, lbl]) => (
                        <option key={p} value={p}>
                          {lbl} ({p})
                        </option>
                      ))}
                    </select>
                    <select
                      value={newLinkCampaignId}
                      onChange={(e) => setNewLinkCampaignId(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                    >
                      <option value="">Optional Campaign...</option>
                      {campaigns.map((c) => (
                        <option key={c.public_id} value={c.public_id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={newLinkUtmSource}
                      onChange={(e) => setNewLinkUtmSource(e.target.value)}
                      placeholder="utm_source (optional)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={newLinkUtmMedium}
                      onChange={(e) => setNewLinkUtmMedium(e.target.value)}
                      placeholder="utm_medium (optional)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold text-white ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
                    >
                      <Plus className="h-4 w-4" />
                      <span>Generate Link</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {links.map((lnk) => (
                  <div
                    key={lnk.public_id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold">{lnk.label}</span>
                        {lnk.is_default && (
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${theme.badgeClass}`}>
                            Default
                          </span>
                        )}
                        {lnk.campaign && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                            {lnk.campaign.name}
                          </span>
                        )}
                      </div>
                      <div className="truncate font-mono text-xs text-slate-600">
                        {lnk.full_url || "Unlocks upon approval"}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {lnk.clicks_count.toLocaleString()} clicks •{" "}
                        {lnk.unique_visitors_count.toLocaleString()} unique visitors
                      </div>
                    </div>

                    {lnk.full_url && (
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void copyText(lnk.public_id, lnk.full_url || "")}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                        >
                          {copiedKey === lnk.public_id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{copiedKey === lnk.public_id ? "Copied" : "Copy"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setQrPreviewLink(lnk)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-50"
                        >
                          <QrCode className="h-3.5 w-3.5" />
                          <span>QR Code</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {qrPreviewLink && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
                  <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-extrabold">{qrPreviewLink.label}</h3>
                      <button type="button" onClick={() => setQrPreviewLink(null)}>
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-4 flex justify-center rounded-xl border border-slate-200 p-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${theme.apiBasePrefix}/links/${qrPreviewLink.public_id}/qr.svg`}
                        alt="Referral QR Code"
                        className="h-56 w-56"
                      />
                    </div>
                    <p className="mt-3 break-all font-mono text-[11px] text-slate-500">
                      {qrPreviewLink.full_url}
                    </p>
                    <a
                      href={`${theme.apiBasePrefix}/links/${qrPreviewLink.public_id}/qr.svg`}
                      download={`${partner.affiliate_code}-${qrPreviewLink.short_token}.svg`}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold text-white ${theme.primaryBgClass}`}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Scalable SVG QR Code</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: COUPON CODES */}
          {activeTab === "coupons" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Promotional Coupon Codes</h1>
                <p className="text-xs text-slate-500">
                  Choose a memorable partner coupon name (e.g. {theme.couponExample}). Customer
                  discount rates and caps are governed by your administrator settings.
                </p>
              </div>

              {couponPerms?.can_generate && (
                <form
                  onSubmit={(e) => void handleCreateCoupon(e)}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold">Generate Partner Coupon</h2>
                    <span className="text-xs font-semibold text-slate-500">
                      Admin-Configured Customer Discount:{" "}
                      <strong>
                        {couponPerms.admin_controlled_discount_type === "percentage"
                          ? `${couponPerms.admin_controlled_discount_value}% OFF`
                          : formatUsdFromCents(couponPerms.admin_controlled_discount_value)}
                      </strong>{" "}
                      (
                      {couponPerms.admin_controlled_duration_type === "recurring"
                        ? "Recurring"
                        : "First payment only"}
                      ) • Max {couponPerms.max_active_coupons} active coupons
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-4">
                    <input
                      type="text"
                      required
                      maxLength={24}
                      value={newCouponCode}
                      onChange={(e) =>
                        setNewCouponCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
                      }
                      placeholder={theme.couponExample}
                      className="rounded-xl border border-slate-300 px-3.5 py-2 font-mono text-xs font-bold uppercase"
                    />
                    <input
                      type="text"
                      value={newCouponDesc}
                      onChange={(e) => setNewCouponDesc(e.target.value)}
                      placeholder="Channel note (optional)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                    <select
                      value={newCouponCampId}
                      onChange={(e) => setNewCouponCampId(e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                    >
                      <option value="">Link to Campaign (Optional)</option>
                      {campaigns.map((c) => (
                        <option key={c.public_id} value={c.public_id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      disabled={actionBusy}
                      className={`rounded-xl px-4 py-2 text-xs font-extrabold text-white ${theme.primaryBgClass} ${theme.primaryHoverClass}`}
                    >
                      Create Coupon
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Coupon Code</th>
                      <th className="px-4 py-3">Customer Discount</th>
                      <th className="px-4 py-3">Duration</th>
                      <th className="px-4 py-3">Redemptions</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {coupons.map((c) => (
                      <tr key={c.public_id}>
                        <td className="px-4 py-3 font-mono font-extrabold">{c.code}</td>
                        <td className="px-4 py-3">
                          {c.discount_type === "percentage"
                            ? `${c.discount_value}%`
                            : formatUsdFromCents(c.discount_value)}
                        </td>
                        <td className="px-4 py-3">
                          {c.duration_type === "recurring" ? "Recurring" : "First payment only"}
                        </td>
                        <td className="px-4 py-3">
                          {c.redemptions_count}
                          {c.max_redemptions ? ` / ${c.max_redemptions}` : ""}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              c.status === "active"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {c.status.replace("_", " ")}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {coupons.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                          No promotional coupons generated yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: CAMPAIGNS */}
          {activeTab === "campaigns" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Campaign Performance</h1>
                <p className="text-xs text-slate-500">
                  Organize links and coupons by marketing channel to measure conversion efficiency.
                </p>
              </div>

              {partner.is_approved && (
                <form
                  onSubmit={(e) => void handleCreateCampaign(e)}
                  className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-4"
                >
                  <input
                    type="text"
                    required
                    value={newCampName}
                    onChange={(e) => setNewCampName(e.target.value)}
                    placeholder="Campaign Name (e.g. Spring Cohort)"
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newCampSource}
                    onChange={(e) => setNewCampSource(e.target.value)}
                    placeholder="utm_source (e.g. youtube)"
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newCampMedium}
                    onChange={(e) => setNewCampMedium(e.target.value)}
                    placeholder="utm_medium (e.g. description)"
                    className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={actionBusy}
                    className={`rounded-xl px-4 py-2 text-xs font-extrabold text-white ${theme.primaryBgClass}`}
                  >
                    Create Campaign
                  </button>
                </form>
              )}

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Campaign</th>
                      <th className="px-4 py-3">Clicks / Uniques</th>
                      <th className="px-4 py-3">Registrations</th>
                      <th className="px-4 py-3">Paid Conversions</th>
                      <th className="px-4 py-3">Conv. Rate</th>
                      <th className="px-4 py-3 text-right">Earned Commission</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {campaigns.map((c) => (
                      <tr key={c.public_id}>
                        <td className="px-4 py-3 font-bold">
                          {c.name}
                          <div className="font-mono text-[10px] text-slate-400">
                            {c.utm_source || "direct"} / {c.utm_medium || "link"}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {c.clicks_count} / {c.unique_visitors_count}
                        </td>
                        <td className="px-4 py-3">{c.registrations_count}</td>
                        <td className="px-4 py-3 font-bold text-emerald-700">
                          {c.paid_conversions_count}
                        </td>
                        <td className="px-4 py-3">{c.conversion_rate_percent.toFixed(2)}%</td>
                        <td className="px-4 py-3 text-right font-extrabold">
                          {formatUsdFromCents(c.earned_commission_cents)}
                        </td>
                      </tr>
                    ))}
                    {campaigns.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                          No campaigns created yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: REFERRED CUSTOMERS (Strict Zero-PII Masking) */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-xl font-extrabold">Referred Customers</h1>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Lock className="h-3.5 w-3.5 text-emerald-600" />
                    <span>
                      Privacy-Protected View: Customer names, emails, phones, and payment cards are
                      strictly masked.
                    </span>
                  </p>
                </div>

                <select
                  value={customerStageFilter}
                  onChange={(e) => setCustomerStageFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold"
                >
                  <option value="">All Customer Stages</option>
                  <option value="registered">Registered (Free)</option>
                  <option value="free_trial">Free Trial</option>
                  <option value="active_subscriber">Active Subscriber</option>
                  <option value="canceled">Canceled</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Masked Customer ID</th>
                      <th className="px-4 py-3">Attribution</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Package</th>
                      <th className="px-4 py-3">Paid Cycles</th>
                      <th className="px-4 py-3">Registered</th>
                      <th className="px-4 py-3 text-right">Net Commission</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {customers.map((cust) => (
                      <tr key={cust.public_id}>
                        <td className="px-4 py-3 font-mono font-extrabold">
                          {cust.masked_customer_ref}
                        </td>
                        <td className="px-4 py-3">
                          {cust.attribution_method.replace("_", " ")}
                          {cust.campaign_name ? ` (${cust.campaign_name})` : ""}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              cust.customer_stage === "active_subscriber"
                                ? "bg-emerald-100 text-emerald-800"
                                : cust.customer_stage === "registered"
                                  ? "bg-sky-100 text-sky-800"
                                  : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {cust.customer_stage.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-4 py-3">{cust.active_plan_name || "Free Account"}</td>
                        <td className="px-4 py-3">{cust.total_paid_cycles}</td>
                        <td className="px-4 py-3">
                          {cust.registered_at ? cust.registered_at.slice(0, 10) : "—"}
                        </td>
                        <td className="px-4 py-3 text-right font-extrabold">
                          {formatUsdFromCents(cust.lifetime_commission_cents)}
                        </td>
                      </tr>
                    ))}
                    {customers.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                          No referred customers recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: COMMISSION HISTORY & IMMUTABLE LEDGER */}
          {activeTab === "commissions" && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h1 className="text-xl font-extrabold">Commission History &amp; Financial Ledger</h1>
                  <p className="text-xs text-slate-500">
                    Calculated on actual net eligible payments after customer discounts and
                    excluding taxes.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={commissionStatusFilter}
                    onChange={(e) => setCommissionStatusFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold"
                  >
                    <option value="">All Statuses</option>
                    <option value="on_hold">On Hold</option>
                    <option value="available">Available</option>
                    <option value="paid">Paid</option>
                    <option value="reversed">Reversed</option>
                  </select>
                  <a
                    href={`${theme.apiBasePrefix}/commissions?format=csv`}
                    download="commissions.csv"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </a>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Plan &amp; Cycle</th>
                      <th className="px-4 py-3">Eligible Net</th>
                      <th className="px-4 py-3">Rate</th>
                      <th className="px-4 py-3">Net Earned</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Hold Release</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {commissions.map((cm) => (
                      <tr key={cm.public_id}>
                        <td className="px-4 py-3">
                          {cm.paid_by_customer_at ? cm.paid_by_customer_at.slice(0, 10) : "—"}
                        </td>
                        <td className="px-4 py-3 font-mono font-bold">{cm.masked_customer_ref}</td>
                        <td className="px-4 py-3">
                          {cm.plan_name} (Cycle #{cm.billing_cycle_number})
                        </td>
                        <td className="px-4 py-3">
                          {formatUsdFromCents(cm.eligible_net_amount_cents)}
                        </td>
                        <td className="px-4 py-3">{cm.applied_commission_percent}%</td>
                        <td className="px-4 py-3 font-extrabold">
                          {formatUsdFromCents(cm.net_commission_cents)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              cm.status === "available" || cm.status === "paid"
                                ? "bg-emerald-100 text-emerald-800"
                                : cm.status === "on_hold"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {cm.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500">
                          {cm.hold_releases_at ? cm.hold_releases_at.slice(0, 10) : "—"}
                        </td>
                      </tr>
                    ))}
                    {commissions.length === 0 && (
                      <tr>
                        <td colSpan={8} className="px-4 py-8 text-center text-slate-400">
                          No commission transactions recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Append-Only Ledger Entries */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-sm font-extrabold">Immutable Financial Ledger Audit Trail</h2>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-100 text-[11px] font-bold uppercase text-slate-400">
                      <tr>
                        <th className="py-2 pr-4">Timestamp</th>
                        <th className="py-2 pr-4">Bucket</th>
                        <th className="py-2 pr-4">Description</th>
                        <th className="py-2 pr-4 text-right">Amount</th>
                        <th className="py-2 text-right">Bucket Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {ledgerEntries.map((le) => (
                        <tr key={le.public_id}>
                          <td className="py-2 pr-4 text-slate-500">
                            {le.created_at ? le.created_at.slice(0, 16).replace("T", " ") : "—"}
                          </td>
                          <td className="py-2 pr-4 font-mono text-[11px]">{le.bucket}</td>
                          <td className="py-2 pr-4">{le.description}</td>
                          <td
                            className={`py-2 pr-4 text-right font-bold ${
                              le.signed_amount_cents >= 0 ? "text-emerald-700" : "text-rose-700"
                            }`}
                          >
                            {le.signed_amount_cents >= 0 ? "+" : ""}
                            {formatUsdFromCents(le.signed_amount_cents)}
                          </td>
                          <td className="py-2 text-right font-mono font-bold">
                            {formatUsdFromCents(le.bucket_balance_after_cents)}
                          </td>
                        </tr>
                      ))}
                      {ledgerEntries.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-6 text-center text-slate-400">
                            No ledger movements recorded yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: PAYOUTS & WITHDRAWALS */}
          {activeTab === "payouts" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Withdrawals &amp; Payout Methods</h1>
                <p className="text-xs text-slate-500">
                  Minimum payout threshold: <strong>{formatUsdFromCents(minPayoutCents)}</strong>.
                  All payout details are encrypted at rest and manually verified by finance.
                </p>
              </div>

              {partner.is_approved && (
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Request Withdrawal */}
                  <form
                    onSubmit={(e) => void handleRequestWithdrawal(e)}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-extrabold">Request Withdrawal</h2>
                      <span className="text-xs font-extrabold text-emerald-700">
                        Available: {formatUsdFromCents(cards?.available_balance_cents || 0)}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <input
                        type="number"
                        step="0.01"
                        min={minPayoutCents / 100}
                        required
                        value={withdrawUsd}
                        onChange={(e) => setWithdrawUsd(e.target.value)}
                        placeholder={`Amount in USD (min $${(minPayoutCents / 100).toFixed(2)})`}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                      />
                      <select
                        value={withdrawMethodId}
                        onChange={(e) => setWithdrawMethodId(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                      >
                        <option value="">Use Default Payout Method</option>
                        {payoutMethods.map((m) => (
                          <option key={m.public_id} value={m.public_id}>
                            {m.masked_summary}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={withdrawNotes}
                        onChange={(e) => setWithdrawNotes(e.target.value)}
                        placeholder="Optional invoice / note for finance team"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                      />
                      <button
                        type="submit"
                        disabled={actionBusy || payoutMethods.length === 0}
                        className={`w-full rounded-xl py-2.5 text-xs font-extrabold text-white disabled:opacity-50 ${theme.primaryBgClass}`}
                      >
                        Submit Withdrawal Request
                      </button>
                    </div>
                  </form>

                  {/* Configure Encrypted Payout Destination */}
                  <form
                    onSubmit={(e) => void handleAddPayoutMethod(e)}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <h2 className="text-sm font-extrabold">Add Encrypted Payout Destination</h2>
                    <div className="mt-4 space-y-3">
                      <select
                        value={methodType}
                        onChange={(e) => setMethodType(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold"
                      >
                        {(allowedPayoutTypes.length > 0
                          ? allowedPayoutTypes
                          : ["paypal", "payoneer", "bank_transfer"]
                        ).map((t) => (
                          <option key={t} value={t}>
                            {t.replace("_", " ").toUpperCase()}
                          </option>
                        ))}
                      </select>

                      {methodType === "bank_transfer" ? (
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            type="text"
                            required
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            placeholder="Bank Name"
                            className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            required
                            value={accountHolder}
                            onChange={(e) => setAccountHolder(e.target.value)}
                            placeholder="Beneficiary Full Name"
                            className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            required
                            value={ibanOrAccount}
                            onChange={(e) => setIbanOrAccount(e.target.value)}
                            placeholder="IBAN / Account Number"
                            className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            value={swiftBic}
                            onChange={(e) => setSwiftBic(e.target.value)}
                            placeholder="SWIFT / BIC (Optional)"
                            className="rounded-xl border border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                      ) : (
                        <input
                          type="email"
                          required
                          value={methodEmail}
                          onChange={(e) => setMethodEmail(e.target.value)}
                          placeholder={`Your ${methodType.toUpperCase()} account email`}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                        />
                      )}

                      <button
                        type="submit"
                        disabled={actionBusy}
                        className="w-full rounded-xl border border-slate-900 bg-slate-900 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800"
                      >
                        Save Payout Method
                      </button>
                    </div>

                    {payoutMethods.length > 0 && (
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                        {payoutMethods.map((pm) => (
                          <div
                            key={pm.public_id}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="font-semibold">
                              <CreditCard className="mr-1.5 inline h-3.5 w-3.5 text-slate-400" />
                              {pm.masked_summary}
                            </span>
                            <button
                              type="button"
                              onClick={async () => {
                                await affiliateClient.deletePayoutMethod(pm.public_id);
                                await loadSectionData("payouts");
                              }}
                              className="text-rose-600 hover:underline"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </form>
                </div>
              )}

              {/* Payout History Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Statement #</th>
                      <th className="px-4 py-3">Destination</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Reference</th>
                      <th className="px-4 py-3 text-right">Statement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {payouts.map((p) => (
                      <tr key={p.public_id}>
                        <td className="px-4 py-3 font-mono font-bold">{p.statement_number}</td>
                        <td className="px-4 py-3">{p.masked_method_summary}</td>
                        <td className="px-4 py-3 font-extrabold">
                          {formatUsdFromCents(p.amount_cents)}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              p.status === "paid"
                                ? "bg-emerald-100 text-emerald-800"
                                : p.status === "rejected" || p.status === "cancelled"
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {p.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px]">
                          {p.transaction_reference || "—"}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <a
                            href={`${theme.apiBasePrefix}/payouts/${p.public_id}/statement`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-slate-700 hover:underline"
                          >
                            <span>Statement</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                      </tr>
                    ))}
                    {payouts.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                          No withdrawals requested yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: MARKETING MATERIALS */}
          {activeTab === "materials" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Approved Marketing Materials Library</h1>
                <p className="text-xs text-slate-500">
                  Official banners, email swipes, social captions, and compliance guidelines
                  automatically personalized with your referral link and promo code.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {materials.map((mat) => (
                  <div
                    key={mat.public_id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${theme.badgeClass}`}>
                          {mat.asset_type.replace("_", " ")}
                        </span>
                        {mat.dimensions_label && (
                          <span className="text-[11px] text-slate-400">{mat.dimensions_label}</span>
                        )}
                      </div>
                      <h3 className="mt-3 text-sm font-extrabold">{mat.title}</h3>
                      {mat.description && (
                        <p className="mt-1 text-xs text-slate-500">{mat.description}</p>
                      )}
                      {mat.personalized_copy && (
                        <pre className="mt-3 max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 whitespace-pre-wrap font-sans text-xs text-slate-700">
                          {mat.personalized_copy}
                        </pre>
                      )}
                    </div>

                    <div className="mt-4 flex items-center gap-2 pt-2">
                      {mat.personalized_copy && (
                        <button
                          type="button"
                          onClick={() =>
                            void copyText(`mat_${mat.public_id}`, mat.personalized_copy || "")
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white ${theme.primaryBgClass}`}
                        >
                          {copiedKey === `mat_${mat.public_id}` ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {copiedKey === `mat_${mat.public_id}`
                              ? "Copied Ready-to-Post Copy"
                              : "Copy Personalized Swipe"}
                          </span>
                        </button>
                      )}
                      {mat.media_url && (
                        <a
                          href={mat.media_url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => void affiliateClient.recordMaterialDownload(mat.public_id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold hover:bg-slate-50"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download Asset</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-extrabold">Partner Notifications</h1>
                  <p className="text-xs text-slate-500">
                    Real-time alerts for approvals, referred signups, commissions, and payouts.
                  </p>
                </div>
                {(unreadCount > 0 || notifications.length > 0) && (
                  <button
                    type="button"
                    onClick={async () => {
                      await affiliateClient.markNotificationsRead();
                      setNotifications([]);
                      setUnreadCount(0);
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold hover:bg-slate-50"
                  >
                    Mark All Read
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.public_id}
                    className={`rounded-2xl border border-slate-900 p-4 ${theme.accentBgClass}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm font-extrabold">{n.title}</span>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-[11px] text-slate-400">
                          {n.created_at ? n.created_at.slice(0, 16).replace("T", " ") : ""}
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            await affiliateClient.markNotificationRead(n.public_id);
                            setNotifications((prev) =>
                              prev.filter((item) => item.public_id !== n.public_id),
                            );
                            setUnreadCount((prev) => Math.max(0, prev - 1));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
                        >
                          <Check className="h-3 w-3" />
                          <span>Mark Read</span>
                        </button>
                      </div>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{n.body}</p>
                  </div>
                ))}
                {notifications.length === 0 && (
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-xs font-medium text-slate-400">
                    All caught up — no unread notifications.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 10: ACCOUNT SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Partner Account Settings</h1>
                <p className="text-xs text-slate-500">
                  Review your active commission agreement and manage email notification preferences.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold">Active Commission Plan Agreement</h2>
                  <div className="group relative inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600">
                    <Lock className="h-3 w-3 text-slate-400" />
                    <span>Managed by Admin</span>
                    <HelpCircle className="h-3.5 w-3.5 text-slate-400" />
                    <div
                      role="tooltip"
                      className="pointer-events-none invisible absolute right-0 bottom-full z-30 mb-2 w-72 rounded-xl bg-[#0F172A] p-3 text-[11px] leading-relaxed font-medium text-slate-200 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100"
                    >
                      Commission rates (First &amp; Renewal %) and plan models are configured
                      exclusively by the program Administrator in the Admin Panel. Changing email
                      alert checkboxes below never alters your commission rates.
                    </div>
                  </div>
                </div>
                <div className="mt-3 grid gap-4 text-xs sm:grid-cols-3">
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <div className="text-slate-500">Assigned Plan</div>
                    <div className="mt-1 font-extrabold">{partner.commission_terms.plan_name}</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <div className="text-slate-500">Commission Rates</div>
                    <div className="mt-1 font-extrabold">
                      {partner.commission_terms.first_payment_percent}% First /{" "}
                      {partner.commission_terms.recurring_payment_percent}% Renewal
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <div className="text-slate-500">Holding &amp; Cookie Window</div>
                    <div className="mt-1 font-extrabold">
                      {partner.commission_terms.hold_period_days}d Hold •{" "}
                      {partner.commission_terms.cookie_window_days}d Cookie
                    </div>
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => void handleSaveSettings(e)}
                className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Partner Name</label>
                    <input
                      type="text"
                      required
                      value={settingsName}
                      onChange={(e) => setSettingsName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Primary Channel / Website URL
                    </label>
                    <input
                      type="url"
                      required
                      value={settingsUrl}
                      onChange={(e) => setSettingsUrl(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                      Non-Essential Email Alert Preferences (Inbox Notifications Only)
                    </h3>
                    <p className="text-xs text-slate-500">
                      Hover the <strong>?</strong> icon on any alert to see what happens when
                      unchecked. Unchecking only mutes emails — your commission rates and earnings
                      continue unchanged.
                    </p>
                  </div>

                  <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        k: "referral_registered",
                        l: "Email alert: New referred customer registration",
                        uncheckedTooltip:
                          "If unchecked: We stop sending an email each time someone registers through your referral link or coupon. Every referred signup is still tracked and attributed to your account normally.",
                        uncheckedNote:
                          "Emails muted • Referred signups are still tracked & attributed.",
                      },
                      {
                        k: "first_subscription_commission",
                        l: "Email alert: First subscription commission earned",
                        uncheckedTooltip: `If unchecked: You will not receive an email when a referred user completes their first paid subscription. You still earn your full ${partner.commission_terms.first_payment_percent}% first-payment commission in your ledger.`,
                        uncheckedNote: `Emails muted • You still earn your ${partner.commission_terms.first_payment_percent}% first-payment commission.`,
                      },
                      {
                        k: "renewal_commission_earned",
                        l: "Email alert: Recurring renewal commission earned",
                        uncheckedTooltip: `If unchecked: You will not receive an email when a referred subscriber renews. Your contract rate (${partner.commission_terms.recurring_payment_percent}% Renewal, managed by Admin) is unaffected and eligible renewal commissions are still credited to your balance.`,
                        uncheckedNote: `Emails muted • Your ${partner.commission_terms.recurring_payment_percent}% renewal commission is still credited automatically.`,
                      },
                      {
                        k: "commission_approved",
                        l: "Email alert: Commission released from hold to Available Balance",
                        uncheckedTooltip: `If unchecked: You will not receive an email when a commission finishes the ${partner.commission_terms.hold_period_days}-day verification hold. Matured commissions still release automatically into your Available Balance for withdrawal.`,
                        uncheckedNote:
                          "Emails muted • Matured commissions still move to Available Balance automatically.",
                      },
                    ].map((opt) => {
                      const isChecked = notifPrefs[opt.k] !== false;
                      return (
                        <div
                          key={opt.k}
                          className={`rounded-xl border p-3.5 transition ${
                            isChecked
                              ? "border-slate-200 bg-white"
                              : "border-amber-200 bg-amber-50/40"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <label className="flex cursor-pointer items-start gap-2.5 text-xs font-semibold text-[#0F172A]">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) =>
                                  setNotifPrefs({ ...notifPrefs, [opt.k]: e.target.checked })
                                }
                                className="mt-0.5 h-4 w-4 shrink-0 rounded"
                              />
                              <span>{opt.l}</span>
                            </label>

                            <div
                              tabIndex={0}
                              title={opt.uncheckedTooltip}
                              className="group relative shrink-0 cursor-help rounded-full p-0.5 text-slate-400 hover:text-slate-700 focus:outline-none"
                            >
                              <HelpCircle className="h-4 w-4" />
                              <div
                                role="tooltip"
                                className="pointer-events-none invisible absolute right-0 bottom-full z-30 mb-2 w-72 rounded-xl bg-[#0F172A] p-3 text-[11px] leading-relaxed font-normal text-slate-100 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus:visible group-focus:opacity-100"
                              >
                                <div className="mb-1 font-extrabold text-amber-300">
                                  What happens if unchecked?
                                </div>
                                {opt.uncheckedTooltip}
                              </div>
                            </div>
                          </div>

                          {!isChecked && (
                            <p className="mt-2 pl-6 text-[11px] font-medium text-amber-800">
                              {opt.uncheckedNote}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={actionBusy}
                  className={`rounded-xl px-5 py-2.5 text-xs font-extrabold text-white ${theme.primaryBgClass}`}
                >
                  Save Settings
                </button>
              </form>
            </div>
          )}

          {/* TAB 11: PARTNER SUPPORT */}
          {activeTab === "support" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-extrabold">Partner Support Desk</h1>
                <p className="text-xs text-slate-500">
                  Need custom creatives, higher coupon allocations, or payout assistance? Message
                  our partnerships team directly.
                </p>
              </div>

              <form
                onSubmit={(e) => void handleSubmitSupport(e)}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Topic</label>
                    <select
                      value={supportCategory}
                      onChange={(e) => setSupportCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs"
                    >
                      <option value="commissions">Commission &amp; Attribution Inquiry</option>
                      <option value="payouts">Withdrawal &amp; Settlement Support</option>
                      <option value="coupons">Custom Coupon / Rate Upgrade Request</option>
                      <option value="links">Tracking Links &amp; Creatives</option>
                      <option value="account">Account Verification</option>
                      <option value="other">General Partnership Question</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700">Subject</label>
                    <input
                      type="text"
                      required
                      value={supportSubject}
                      onChange={(e) => setSupportSubject(e.target.value)}
                      placeholder="Brief summary of your request"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="Include any campaign names, statement numbers, or promotional plans..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={actionBusy}
                  className={`rounded-xl px-5 py-2.5 text-xs font-extrabold text-white ${theme.primaryBgClass}`}
                >
                  Submit Partner Ticket
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
