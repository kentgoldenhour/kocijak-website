export interface PromoBannerConfig {
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

export interface SiteConfig {
  showPromoBanner: boolean;
  promoBanner: PromoBannerConfig;
  isRegistrationOpen: boolean;
  nextRegistrationOpenDate: string;
  isVotingActive: boolean;
}

export const SITE_CONFIG: SiteConfig = {
  showPromoBanner: true,
  promoBanner: {
    badge: "Acara Mendatang",
    title: "Malam Final Pemilihan Koko Cici Jakarta",
    subtitle:
      "Saksikan penobatan duta pariwisata, sosial, dan budaya Tionghoa DKI Jakarta.",
    ctaText: "Info E-Ticket",
    ctaLink: "/kegiatan",
  },
  isRegistrationOpen: false,
  nextRegistrationOpenDate: "2027-04-01T00:00:00+07:00",
  isVotingActive: false,
};
