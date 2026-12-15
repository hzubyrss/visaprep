import type { Metadata } from "next";
import { OtpCopyClient } from "@/components/auth/OtpCopyClient";

export const metadata: Metadata = {
  title: "Copy Verification Code",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function OtpCopyPage() {
  return <OtpCopyClient />;
}
