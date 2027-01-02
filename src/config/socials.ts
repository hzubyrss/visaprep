export interface SocialChannelConfig {
  id:
    | "youtube"
    | "tiktok"
    | "facebook_page"
    | "facebook_group"
    | "instagram"
    | "linkedin"
    | "whatsapp_channel";
  label: string;
  shortLabel: string;
  url: string;
  includeInSameAs?: boolean;
}

/**
 * Single source of truth for official VisaPrepAI social & community channels.
 * Leave `url` as `""` for channels not yet live — UI components automatically hide empty slots.
 */
export const OFFICIAL_SOCIAL_LINKS: SocialChannelConfig[] = [
  {
    id: "youtube",
    label: "YouTube Official Channel",
    shortLabel: "YouTube",
    url: "https://www.youtube.com/@visaprepai_official",
    includeInSameAs: true,
  },
  {
    id: "tiktok",
    label: "TikTok Official Profile",
    shortLabel: "TikTok",
    url: "https://www.tiktok.com/@visaprepai",
    includeInSameAs: true,
  },
  {
    id: "facebook_page",
    label: "Facebook Official Page",
    shortLabel: "Facebook Page",
    url: "https://www.facebook.com/profile.php?id=61598268425301",
    includeInSameAs: true,
  },
  {
    id: "facebook_group",
    label: "Official Facebook Visa Prep Group",
    shortLabel: "Visa Prep Group",
    url: "https://www.facebook.com/groups/1909722190194300/",
    includeInSameAs: true,
  },
  {
    id: "instagram",
    label: "Instagram (@visaprepai)",
    shortLabel: "Instagram",
    url: "",
    includeInSameAs: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn (VisaPrepAI)",
    shortLabel: "LinkedIn",
    url: "",
    includeInSameAs: true,
  },
  {
    id: "whatsapp_channel",
    label: "WhatsApp Visa Prep Channel",
    shortLabel: "WhatsApp",
    url: "",
    includeInSameAs: false,
  },
];

export function getActiveSocialLinks(): SocialChannelConfig[] {
  return OFFICIAL_SOCIAL_LINKS.filter((item) => item.url.trim().length > 0);
}

export function getOrganizationSameAsUrls(): string[] {
  return OFFICIAL_SOCIAL_LINKS.filter(
    (item) => item.includeInSameAs !== false && item.url.trim().length > 0,
  ).map((item) => item.url.trim());
}
