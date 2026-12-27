export interface AffiliateProgramInfo {
  tenant: "galkar" | "visaprep";
  brand: string;
  base_url: string;
  code_prefix: string;
  registration_enabled: boolean;
  default_commission_percent: number;
  cookie_window_days: number;
  hold_period_days: number;
  min_payout_cents: number;
  min_payout_usd: number;
  available_payout_methods: string[];
  allow_coupon_generation: boolean;
  default_coupon_discount_type: string;
  default_coupon_discount_value: number;
  terms_version: string;
  terms_markdown: string;
  approved_landing_paths: Record<string, string>;
}

export interface AffiliateCommissionTerms {
  plan_name: string;
  model_type: string;
  model_label: string;
  first_payment_percent: number;
  recurring_payment_percent: number;
  duration_unit: string;
  duration_value: number | null;
  rules: Array<{
    sequence_order: number;
    cycle_from: number;
    cycle_to: number | null;
    commission_bps: number;
  }>;
  hold_period_days: number;
  cookie_window_days: number;
  min_payout_cents: number;
}

export interface AffiliatePartnerProfile {
  public_id: string;
  tenant: "galkar" | "visaprep";
  brand: string;
  affiliate_code: string | null;
  full_name: string;
  email: string;
  country_code: string;
  phone_number: string;
  website_or_social_url: string;
  marketing_platform: string;
  promotional_method: string;
  status: "pending_approval" | "approved" | "rejected" | "suspended" | "terminated";
  status_reason: string | null;
  is_approved: boolean;
  approved_at: string | null;
  created_at: string | null;
  notification_preferences: Record<string, boolean>;
  unread_notifications_count: number;
  commission_terms: AffiliateCommissionTerms;
}

export interface AffiliateOverviewCards {
  total_referral_clicks: number;
  estimated_unique_visitors: number;
  total_registered_users: number;
  total_paid_subscribers: number;
  active_referred_subscribers: number;
  conversion_rate_percent: number;
  first_payment_commissions_cents: number;
  recurring_commissions_cents: number;
  pending_commission_cents: number;
  available_balance_cents: number;
  lifetime_earnings_cents: number;
  total_withdrawals_cents: number;
}

export interface AffiliateOverviewPayload {
  cards: AffiliateOverviewCards;
  analytics: {
    visitor_to_registration_percent: number;
    registration_to_paid_percent: number;
    period_referred_revenue_cents: number;
    period_refund_adjusted_commission_cents: number;
    earnings_per_click_cents: number;
    subscriber_retention_percent: number;
    measurement_notes: {
      clicks: string;
      registrations: string;
      transactions: string;
    };
  };
  stage_breakdown?: {
    active_subscriber: number;
    registered: number;
    free_trial: number;
    canceled: number;
    refunded: number;
  };
  series: Array<{
    date: string;
    label: string;
    clicks: number;
    unique_visitors?: number;
    registrations: number;
    paid_users?: number;
    commission_cents: number;
  }>;
  partner: AffiliatePartnerProfile;
  default_referral_url: string | null;
}

export interface AffiliateReferralLinkItem {
  public_id: string;
  label: string;
  short_token: string;
  destination_path: string;
  full_url: string | null;
  qr_svg_path: string | null;
  campaign: { public_id: string; name: string; slug: string } | null;
  is_default: boolean;
  is_active: boolean;
  clicks_count: number;
  unique_visitors_count: number;
  created_at: string | null;
}

export interface AffiliateCampaignItem {
  public_id: string;
  name: string;
  slug: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  notes: string | null;
  status: string;
  clicks_count: number;
  unique_visitors_count: number;
  registrations_count: number;
  paid_conversions_count: number;
  earned_commission_cents: number;
  conversion_rate_percent: number;
  created_at: string | null;
}

export interface AffiliateCouponItem {
  public_id: string;
  code: string;
  description: string | null;
  status: string;
  discount_type: string;
  discount_value: number;
  duration_type: string;
  new_customers_only: boolean;
  max_redemptions: number | null;
  redemptions_count: number;
  expires_at: string | null;
  campaign: { public_id: string; name: string } | null;
  created_at: string | null;
}

export interface AffiliateMaskedCustomerItem {
  public_id: string;
  masked_customer_ref: string;
  attribution_method: string;
  campaign_name: string | null;
  customer_stage: string;
  active_plan_name: string | null;
  active_plan_interval: string | null;
  total_paid_cycles: number;
  lifetime_commission_cents: number;
  registered_at: string | null;
  first_paid_at: string | null;
  latest_renewal_at: string | null;
  canceled_at: string | null;
}

export interface AffiliateCommissionItem {
  public_id: string;
  masked_customer_ref: string;
  commission_type: string;
  billing_cycle_number: number;
  subscription_interval: string;
  plan_name: string;
  coupon_code: string | null;
  campaign_name: string | null;
  gross_amount_cents: number;
  discount_amount_cents: number;
  tax_excluded_cents: number;
  eligible_net_amount_cents: number;
  applied_commission_percent: number;
  model_type_applied: string;
  commission_amount_cents: number;
  reversed_amount_cents: number;
  net_commission_cents: number;
  currency: string;
  status: string;
  reversal_reason: string | null;
  paid_by_customer_at: string | null;
  hold_releases_at: string | null;
}

export interface AffiliateLedgerEntryItem {
  public_id: string;
  entry_type: string;
  bucket: string;
  direction: string;
  signed_amount_cents: number;
  bucket_balance_after_cents: number;
  currency: string;
  description: string;
  created_at: string | null;
}

export interface AffiliatePayoutMethodItem {
  public_id: string;
  method_type: string;
  label: string;
  masked_summary: string;
  currency: string;
  is_default: boolean;
  created_at: string | null;
}

export interface AffiliatePayoutItem {
  public_id: string;
  statement_number: string;
  method_type: string;
  masked_method_summary: string;
  amount_cents: number;
  currency: string;
  status: string;
  transaction_reference: string | null;
  rejection_reason: string | null;
  requested_at: string | null;
  paid_at: string | null;
  statement_url: string;
}

export interface AffiliateMarketingMaterialItem {
  public_id: string;
  asset_type: string;
  title: string;
  description: string | null;
  dimensions_label: string | null;
  media_url: string | null;
  mime_type: string | null;
  personalized_copy: string | null;
  version: number;
  downloads_count: number;
}

export interface AffiliateNotificationItem {
  public_id: string;
  event_key: string;
  title: string;
  body: string;
  severity: "info" | "success" | "warning" | "danger";
  read_at: string | null;
  created_at: string | null;
}

export interface AffiliateBrandTheme {
  tenant: "galkar" | "visaprep";
  brandName: string;
  tagline: string;
  domainLabel: string;
  apiBasePrefix: string;
  codeExample: string;
  couponExample: string;
  primaryHex: string;
  secondaryHex: string;
  accentBgClass: string;
  primaryBgClass: string;
  primaryHoverClass: string;
  primaryTextClass: string;
  badgeClass: string;
  darkHeroBgClass: string;
  accentPillClass: string;
  audiences: Array<{ title: string; description: string }>;
  productHighlights: string[];
}
