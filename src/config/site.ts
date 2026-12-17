export const site = {
  name: "Dolfs Shipping",
  legalName: "Dolfs Shipping & Allied Nigeria Limited",
  phones: ["+234 815 951 6449", "+234 708 723 8593", "+234 808 938 5106"],
  address: ["20, Kofo Abayomi Avenue", "Apapa, Lagos", "Nigeria"],
  /** Real profile URLs only; the footer and contact page hide this when empty. */
  social: [] as { label: string; href: string }[],
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
};

export const toTel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const toSms = (phone: string, body: string) =>
  `sms:${phone.replace(/\s/g, "")}?body=${encodeURIComponent(body)}`;
