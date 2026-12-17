import { useSearchParams } from "react-router";
import { PageMeta } from "@/components/ui/PageMeta";
import { site, toTel } from "@/config/site";
import { EnquiryForm } from "./EnquiryForm";

export default function ContactPage() {
  const [params] = useSearchParams();

  return (
    <div className="bg-hull text-white">
      <PageMeta
        title="Contact"
        description="Call Dolfs Shipping or send an enquiry. Our office is at 20, Kofo Abayomi Avenue, Apapa, Lagos."
      />
      <div className="shell grid gap-14 pt-36 pb-20 lg:grid-cols-2 lg:gap-20 lg:pt-44 lg:pb-32">
        <div className="hero-copy">
          <h1 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            We are here to assist
          </h1>
          <div className="mt-10 lg:mt-14">
            <h2>Phone lines</h2>
            <ul className="mt-2">
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={toTel(phone)}
                    className="title inline-flex min-h-12 items-center text-[clamp(1.5rem,2.6vw,2.25rem)] underline-offset-8 hover:underline"
                  >
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-md">
              For urgent matters, please call. We typically respond to messages
              within 24 hours.
            </p>
          </div>
          <div className="mt-10">
            <h2>Office</h2>
            <address className="title mt-2 text-xl not-italic">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            {site.social.length > 0 && (
              <ul className="mt-6 flex gap-6">
                {site.social.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="underline underline-offset-4">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <EnquiryForm defaultSubject={params.get("subject") ?? ""} />
      </div>
    </div>
  );
}
