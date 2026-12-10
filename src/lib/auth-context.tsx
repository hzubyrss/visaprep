"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { apiFetch, ApiError, clearLegacyStoredToken, getOrCreateDeviceId } from "./api";

export type AppScope = "english_translator" | "visa_interview" | "shared";

export interface ProductEntitlement {
  product_slug: string;
  plan_slug?: string | null;
  plan_name?: string | null;
  status: string;
  minutes_allowance: number;
  minutes_used: number;
  minutes_remaining: number;
  daily_minutes_limit: number;
  daily_minutes_used?: number;
  daily_minutes_remaining?: number;
  credits_allowance?: number;
  period_ends_at?: string | null;
  renews_at?: string | null;
}

export interface AuthUser {
  public_id: string;
  name: string;
  email: string;
  email_verified_at?: string | null;
  phone_e164?: string | null;
  app_scope?: string;
  memberships?: string[];
  locale: string;
  timezone: string;
  is_admin: boolean;
  audio_retention_days: number;
  credit_balance: number;
  subscription_renews_at?: string | null;
  plan?: {
    slug: string;
    name: string;
    tier: string;
    max_session_minutes: number;
    allowed_categories?: string[];
    allowed_modes?: string[];
  } | null;
  product_entitlements?: Record<string, ProductEntitlement>;
}

export interface EmailOtpRequestResult {
  message: string;
  email: string;
  app_scope: string;
  expires_in_seconds: number;
  resend_after_seconds: number;
  delivery_status?: string;
  provider?: string;
  debug_code?: string | null;
}

export interface VerifyEmailOtpPayload {
  email: string;
  code: string;
  appScope: AppScope;
  name?: string;
  accept_terms?: boolean;
  age_confirmed_18_plus?: boolean;
  referral_code?: string;
  referral_source?: string;
}

export interface PhoneOtpSendResult {
  message: string;
  app_scope: string;
  country_code: string;
  phone_number: string;
  phone_e164: string;
  expires_in_seconds: number;
  resend_after_seconds: number;
  is_existing_user?: boolean;
  provider?: string;
  debug_code?: string | null;
}

export interface VerifyPhoneOtpPayload {
  countryCode: string;
  phoneNumber: string;
  code: string;
  appScope: AppScope;
  name?: string;
  accept_terms?: boolean;
  age_confirmed_18_plus?: boolean;
  referral_code?: string;
  referral_source?: string;
}

export interface VerifyEmailOtpResult {
  user: AuthUser;
  is_new_user: boolean;
  is_new_membership?: boolean;
  app_scope: string;
  session_mode: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  requestEmailOtp: (
    email: string,
    appScope: AppScope,
    websiteHoneypot?: string
  ) => Promise<EmailOtpRequestResult>;
  resendEmailOtp: (
    email: string,
    appScope: AppScope,
    websiteHoneypot?: string
  ) => Promise<EmailOtpRequestResult>;
  verifyEmailOtp: (payload: VerifyEmailOtpPayload) => Promise<VerifyEmailOtpResult>;
  requestPhoneOtp: (
    countryCode: string,
    phoneNumber: string,
    appScope: AppScope
  ) => Promise<PhoneOtpSendResult>;
  verifyPhoneOtp: (payload: VerifyPhoneOtpPayload) => Promise<VerifyEmailOtpResult>;
  activateMembership: (appScope: "english_translator" | "visa_interview") => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    clearLegacyStoredToken();
    try {
      const data = await apiFetch<{ user: AuthUser }>("/auth/me");
      setUser(data.user);
    } catch (err) {
      // Only clear user session on explicit 401/403 so transient network blips never wipe UI state
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        setUser(null);
      } else if (!user) {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refreshUser();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refreshUser]);

  const requestEmailOtp = useCallback(
    async (
      email: string,
      appScope: AppScope,
      websiteHoneypot = ""
    ): Promise<EmailOtpRequestResult> => {
      return apiFetch<EmailOtpRequestResult>("/auth/otp/request", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          app_scope: appScope,
          client_type: "web",
          device_id: getOrCreateDeviceId(),
          ...(websiteHoneypot ? { website: websiteHoneypot } : {}),
        }),
      });
    },
    []
  );

  const resendEmailOtp = useCallback(
    async (
      email: string,
      appScope: AppScope,
      websiteHoneypot = ""
    ): Promise<EmailOtpRequestResult> => {
      return apiFetch<EmailOtpRequestResult>("/auth/otp/resend", {
        method: "POST",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          app_scope: appScope,
          client_type: "web",
          device_id: getOrCreateDeviceId(),
          ...(websiteHoneypot ? { website: websiteHoneypot } : {}),
        }),
      });
    },
    []
  );

  const verifyEmailOtp = useCallback(
    async (payload: VerifyEmailOtpPayload): Promise<VerifyEmailOtpResult> => {
      clearLegacyStoredToken();
      const tz =
        typeof Intl !== "undefined"
          ? Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
          : "UTC";

      const data = await apiFetch<VerifyEmailOtpResult>("/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({
          email: payload.email.trim().toLowerCase(),
          code: payload.code.replace(/\D+/g, "").slice(0, 6),
          app_scope: payload.appScope,
          client_type: "web",
          timezone: tz,
          ...(payload.name?.trim() ? { name: payload.name.trim() } : {}),
          ...(payload.referral_code?.trim() ? { referral_code: payload.referral_code.trim().toUpperCase() } : {}),
          ...(payload.referral_source ? { referral_source: payload.referral_source } : {}),
          accept_terms: payload.accept_terms ?? true,
          age_confirmed_18_plus: payload.age_confirmed_18_plus ?? true,
        }),
      });

      setUser(data.user);
      return data;
    },
    []
  );

  const requestPhoneOtp = useCallback(
    async (
      countryCode: string,
      phoneNumber: string,
      appScope: AppScope
    ): Promise<PhoneOtpSendResult> => {
      return apiFetch<PhoneOtpSendResult>("/auth/otp/send", {
        method: "POST",
        body: JSON.stringify({
          app_scope: appScope,
          country_code: countryCode.trim(),
          phone_number: phoneNumber.replace(/[^\d]/g, ""),
        }),
      });
    },
    []
  );

  const verifyPhoneOtp = useCallback(
    async (payload: VerifyPhoneOtpPayload): Promise<VerifyEmailOtpResult> => {
      clearLegacyStoredToken();
      const tz =
        typeof Intl !== "undefined"
          ? Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"
          : "UTC";

      const data = await apiFetch<VerifyEmailOtpResult>("/auth/otp/verify", {
        method: "POST",
        body: JSON.stringify({
          app_scope: payload.appScope,
          client_type: "web",
          country_code: payload.countryCode.trim(),
          phone_number: payload.phoneNumber.replace(/[^\d]/g, ""),
          code: payload.code.replace(/\D+/g, "").slice(0, 6),
          timezone: tz,
          ...(payload.name?.trim() ? { name: payload.name.trim() } : {}),
          ...(payload.referral_code?.trim() ? { referral_code: payload.referral_code.trim().toUpperCase() } : {}),
          ...(payload.referral_source ? { referral_source: payload.referral_source } : {}),
          accept_terms: payload.accept_terms ?? true,
          age_confirmed_18_plus: payload.age_confirmed_18_plus ?? true,
        }),
      });

      setUser(data.user);
      return data;
    },
    []
  );

  const activateMembership = useCallback(
    async (appScope: "english_translator" | "visa_interview"): Promise<AuthUser> => {
      const data = await apiFetch<{ user: AuthUser }>("/auth/memberships/activate", {
        method: "POST",
        body: JSON.stringify({ app_scope: appScope }),
      });
      setUser(data.user);
      return data.user;
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors during logout cleanup
    }
    clearLegacyStoredToken();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        requestEmailOtp,
        resendEmailOtp,
        verifyEmailOtp,
        requestPhoneOtp,
        verifyPhoneOtp,
        activateMembership,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
