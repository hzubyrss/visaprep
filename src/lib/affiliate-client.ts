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
  AffiliateProgramInfo,
  AffiliateReferralLinkItem,
} from "./affiliate-types";

export const VISAPREP_AFFILIATE_THEME: AffiliateBrandTheme = {
  tenant: "visaprep",
  brandName: "VisaPrepAI",
  tagline:
    "AI Embassy Visa Mock Interview Simulator for US F-1, B1/B2, H-1B, UK, Canada, Australia & Schengen",
  domainLabel: "visaprepai.com",
  apiBasePrefix: "/api/v1/affiliate/visaprep",
  codeExample: "VP48291",
  couponExample: "VISAWITHAHMED",
  primaryHex: "#2563EB",
  secondaryHex: "#38BDF8",
  accentBgClass: "bg-[#EFF6FF]",
  primaryBgClass: "bg-[#2563EB]",
  primaryHoverClass: "hover:bg-[#1D4ED8]",
  primaryTextClass: "text-[#2563EB]",
  badgeClass: "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
  darkHeroBgClass: "bg-gradient-to-br from-[#0F172A] via-[#0B2559] to-[#1D4ED8]",
  accentPillClass: "bg-[#0D9488] text-white",
  audiences: [
    {
      title: "Study-Abroad & Education Consultants",
      description:
        "Help F-1, UK Student Route, Canada Study Permit, and Australia Subclass 500 students practice realistic officer questions before embassy day.",
    },
    {
      title: "Visa & Immigration Creators",
      description:
        "Share custom promo codes like VISAWITHAHMED and deep links to F-1, B1/B2, and H-1B mock simulators on YouTube, TikTok, and Instagram.",
    },
    {
      title: "University & Career Counselors",
      description:
        "Equip applicants and international graduates with structured voice mock interviews and instant AI rubric scoring.",
    },
    {
      title: "Travel & Relocation Publishers",
      description:
        "Monetize visa-guide articles, checklists, and student forums with 30-day server-side referral attribution and QR codes.",
    },
  ],
  productHighlights: [
    "Live Voice Consular Mock Interviews (US F-1, B1/B2, H-1B, UK, CA, AU, Schengen)",
    "Dynamic Follow-Up Probing & Section 214(b) Readiness Rubric",
    "Flexible Subscription Plans & One-Time Interview Credit Packs",
    "Audited Net Pre-Tax Commission Ledger & USD Withdrawals",
  ],
};

export class AffiliateApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AffiliateApiError";
    this.status = status;
  }
}

async function requestAffiliate<T>(path: string, init?: RequestInit): Promise<T> {
  const clean = path.replace(/^\/+/, "");
  const res = await fetch(`/api/v1/affiliate/visaprep/${clean}`, {
    ...init,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });

  const payload = (await res.json().catch(() => ({}))) as {
    message?: string;
    errors?: Record<string, string[]>;
    data?: T;
  };

  if (!res.ok) {
    const firstFieldError = payload.errors
      ? Object.values(payload.errors).flat()[0]
      : undefined;
    throw new AffiliateApiError(
      firstFieldError || payload.message || "Request could not be completed.",
      res.status,
    );
  }

  return (payload.data !== undefined ? payload.data : (payload as unknown)) as T;
}

export function formatUsdFromCents(cents: number | null | undefined): string {
  const value = Number(cents || 0) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export const affiliateClient = {
  getProgram: () => requestAffiliate<AffiliateProgramInfo>("program"),

  trackClick: (payload: Record<string, string | undefined>) =>
    requestAffiliate<{ tracked: boolean; click_token?: string }>("track-click", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  requestOtp: (email: string, purpose: "register" | "login", resend = false) =>
    requestAffiliate<{
      message: string;
      email: string;
      expires_in_seconds: number;
      resend_after_seconds: number;
      debug_code?: string | null;
    }>("auth/otp/request", {
      method: "POST",
      body: JSON.stringify({ email, purpose, resend }),
    }),

  register: (payload: Record<string, unknown>) =>
    requestAffiliate<{ partner: AffiliatePartnerProfile }>("auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (email: string, otp_code: string) =>
    requestAffiliate<{ partner: AffiliatePartnerProfile }>("auth/login", {
      method: "POST",
      body: JSON.stringify({ email, otp_code }),
    }),

  me: () => requestAffiliate<{ partner: AffiliatePartnerProfile }>("auth/me"),

  logout: () =>
    requestAffiliate<{ message: string }>("auth/logout", {
      method: "POST",
    }),

  getOverview: (range = "30d") =>
    requestAffiliate<AffiliateOverviewPayload>(`overview?range=${encodeURIComponent(range)}`),

  getLinks: () =>
    requestAffiliate<{
      approved_landing_paths: Record<string, string>;
      links: AffiliateReferralLinkItem[];
    }>("links"),

  createLink: (payload: {
    label: string;
    destination_path: string;
    campaign_id?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
  }) =>
    requestAffiliate<AffiliateReferralLinkItem>("links", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getCampaigns: () =>
    requestAffiliate<{ campaigns: AffiliateCampaignItem[] }>("campaigns"),

  createCampaign: (payload: {
    name: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    notes?: string;
  }) =>
    requestAffiliate<AffiliateCampaignItem>("campaigns", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getCoupons: () =>
    requestAffiliate<{
      permissions: {
        can_generate: boolean;
        max_active_coupons: number;
        requires_manual_approval: boolean;
        admin_controlled_discount_type: string;
        admin_controlled_discount_value: number;
        admin_controlled_duration_type: string;
      };
      coupons: AffiliateCouponItem[];
    }>("coupons"),

  createCoupon: (payload: { code: string; description?: string; campaign_id?: string }) =>
    requestAffiliate<AffiliateCouponItem>("coupons", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getCustomers: (stage = "") =>
    requestAffiliate<{
      customers: AffiliateMaskedCustomerItem[];
      meta: { current_page: number; last_page: number; total: number };
    }>(`customers${stage ? `?stage=${encodeURIComponent(stage)}` : ""}`),

  getCommissions: (status = "") =>
    requestAffiliate<{
      balances: Record<string, number>;
      commissions: AffiliateCommissionItem[];
      ledger_entries: AffiliateLedgerEntryItem[];
      meta: { current_page: number; last_page: number; total: number };
    }>(`commissions${status ? `?status=${encodeURIComponent(status)}` : ""}`),

  getPayoutMethods: () =>
    requestAffiliate<{
      available_method_types: string[];
      methods: AffiliatePayoutMethodItem[];
    }>("payout-methods"),

  savePayoutMethod: (payload: {
    method_type: string;
    label?: string;
    is_default?: boolean;
    details: Record<string, string>;
  }) =>
    requestAffiliate<AffiliatePayoutMethodItem>("payout-methods", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  deletePayoutMethod: (publicId: string) =>
    requestAffiliate<{ message: string }>(`payout-methods/${encodeURIComponent(publicId)}`, {
      method: "DELETE",
    }),

  getPayouts: () =>
    requestAffiliate<{
      min_payout_cents: number;
      balances: Record<string, number>;
      payouts: AffiliatePayoutItem[];
    }>("payouts"),

  requestPayout: (payload: {
    amount_cents: number;
    payout_method_id?: string;
    notes?: string;
    idempotency_key: string;
  }) =>
    requestAffiliate<{ public_id: string; statement_number: string; status: string }>("payouts", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getMarketingMaterials: () =>
    requestAffiliate<{ materials: AffiliateMarketingMaterialItem[] }>("marketing-materials"),

  recordMaterialDownload: (publicId: string) =>
    requestAffiliate<{ downloads_count: number; download_url: string | null }>(
      `marketing-materials/${encodeURIComponent(publicId)}/download`,
      { method: "POST" },
    ),

  getNotifications: () =>
    requestAffiliate<{ unread_count: number; notifications: AffiliateNotificationItem[] }>(
      "notifications",
    ),

  markNotificationsRead: () =>
    requestAffiliate<{ message: string }>("notifications/read-all", { method: "POST" }),

  markNotificationRead: (publicId: string) =>
    requestAffiliate<{ unread_count: number }>(
      `notifications/${encodeURIComponent(publicId)}/read`,
      { method: "POST" },
    ),

  updateSettings: (payload: Record<string, unknown>) =>
    requestAffiliate<{ partner: AffiliatePartnerProfile }>("settings", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  submitSupport: (payload: { subject: string; category: string; message: string }) =>
    requestAffiliate<{ ticket_ref: string }>("support", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
