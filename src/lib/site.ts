export const SITE = {
  name: "Hampton Chase HOA",
  location: "Marietta, GA \u00b7 Cobb County",
  email: "hamptonchase@gmail.com",
  mailto(subject?: string) {
    return "mailto:hamptonchase@gmail.com" + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  },
  links: {
    cobbEma: "https://www.cobbcounty.org/public-safety/ema",
    nws: "https://forecast.weather.gov/zipcity.php?inputstring=30008",
    cobbGarbage: "https://www.cobbcounty.org/swb/garbage-collection",
    mariettaSanitation: "https://www.mariettaga.gov/206/Sanitation",
  },
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/documents", label: "Documents" },
  { href: "/announcements", label: "Announcements" },
  { href: "/calendar", label: "Calendar" },
  {
    label: "Community",
    children: [
      { href: "/new-residents", label: "New Residents" },
      { href: "/trash-recycling", label: "Trash & Recycling" },
      { href: "/local-resources", label: "Local Resources" },
      { href: "/gallery", label: "Photo Gallery" },
    ],
  },
  { href: "/board", label: "Board & Contact" },
] as const;
