/** Public URLs. These are indexed and linked externally, so keep them stable. */
export const paths = {
  home: "/",
  about: "/about-us",
  services: "/our-services",
  vesselSupport: "/marine-agency-services",
  team: "/our-team",
  contact: "/contact-us",
} as const;

export const navigation = [
  { label: "About", to: paths.about },
  { label: "Services", to: paths.services },
  { label: "Vessel support", to: paths.vesselSupport },
  { label: "Team", to: paths.team },
];
