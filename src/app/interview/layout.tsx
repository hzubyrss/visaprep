import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Interview Room",
  robots: {
    index: false,
    follow: false,
  },
};

export default function InterviewRoomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
