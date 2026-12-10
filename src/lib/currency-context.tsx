"use client";

import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export type SupportedCurrency = "USD" | "PKR" | "INR";

const STORAGE_KEY = "vp_display_currency";
const CURRENCY_EVENT = "vp-currency-change";

// Transparent reference rates strictly for display estimation when checkout charges in USD
const REFERENCE_RATES: Record<SupportedCurrency, number> = {
  USD: 1,
  PKR: 278,
  INR: 84.5,
};

function readStoredCurrency(): SupportedCurrency {
  if (typeof window === "undefined") return "USD";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "PKR" || saved === "INR" || saved === "USD") {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "USD";
}

function subscribeCurrency(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(CURRENCY_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CURRENCY_EVENT, onChange);
  };
}

interface CurrencyContextValue {
  currency: SupportedCurrency;
  setCurrency: (next: SupportedCurrency) => void;
  formatDisplayPrice: (usdCents: number) => string;
  isEstimatedCurrency: boolean;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const currency = useSyncExternalStore<SupportedCurrency>(
    subscribeCurrency,
    readStoredCurrency,
    () => "USD"
  );

  const setCurrency = useCallback((next: SupportedCurrency) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new Event(CURRENCY_EVENT));
    } catch {
      // Ignore storage failures
    }
  }, []);

  const formatDisplayPrice = useCallback(
    (usdCents: number): string => {
      if (!usdCents || usdCents <= 0) {
        if (currency === "PKR") return "PKR 0";
        if (currency === "INR") return "₹0";
        return "$0";
      }
      const usdAmount = usdCents / 100;
      if (currency === "USD") {
        return Number.isInteger(usdAmount) ? `$${usdAmount}` : `$${usdAmount.toFixed(2)}`;
      }
      const converted = Math.round(usdAmount * REFERENCE_RATES[currency]);
      if (currency === "PKR") {
        return `~PKR ${converted.toLocaleString("en-US")}`;
      }
      return `~₹${converted.toLocaleString("en-US")}`;
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatDisplayPrice,
        isEstimatedCurrency: currency !== "USD",
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
}
