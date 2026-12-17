import { site } from "@/config/site";

export interface Enquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const canSendOnline = Boolean(site.contactEndpoint);

export async function sendEnquiry(enquiry: Enquiry) {
  const response = await fetch(site.contactEndpoint!, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(enquiry),
  });
  if (!response.ok) throw new Error(`Enquiry failed: ${response.status}`);
}

export const formatEnquiry = ({ name, email, subject, message }: Enquiry) =>
  `${subject}\n\n${message}\n\n${name}\n${email}`;
