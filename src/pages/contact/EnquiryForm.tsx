import { useState, type FormEvent, type ReactNode } from "react";
import { buttonStyles } from "@/components/ui/button-styles";
import { site, toSms } from "@/config/site";
import {
  canSendOnline,
  formatEnquiry,
  sendEnquiry,
  type Enquiry,
} from "./enquiry";

type Status = "editing" | "sending" | "sent" | "failed" | "prepared";

const fieldStyles =
  "w-full border-0 border-b-2 border-ink/30 bg-transparent px-0 py-3 text-lg transition-colors outline-none placeholder:text-slate/80 focus:border-cobalt";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
    </div>
  );
}

/** Shown when the enquiry could not be sent from the page itself. */
function ManualHandOff({ text, failed }: { text: string; failed: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <h2 className="title text-2xl lg:text-3xl">
        {failed ? "We couldn’t send that" : "Your enquiry is ready"}
      </h2>
      <p className="mt-3 text-slate">
        {failed
          ? "Nothing was lost. Text it to us or copy it, or call any of our phone lines."
          : "It hasn’t been sent yet. Text it to our team, or copy it to send another way."}
      </p>
      <p className="mt-6 max-h-72 overflow-y-auto bg-mist p-5 wrap-anywhere whitespace-pre-wrap">
        {text}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={toSms(site.phones[0], text)} className={buttonStyles("hull")}>
          Text {site.phones[0]}
        </a>
        <button
          type="button"
          onClick={copy}
          className={buttonStyles("outline")}
        >
          {copied ? "Copied" : "Copy enquiry"}
        </button>
      </div>
    </div>
  );
}

export function EnquiryForm({ defaultSubject }: { defaultSubject: string }) {
  const [status, setStatus] = useState<Status>("editing");
  const [enquiry, setEnquiry] = useState<Enquiry>({
    name: "",
    email: "",
    subject: defaultSubject,
    message: "",
  });

  const bind = (name: keyof Enquiry) => ({
    id: name,
    name,
    required: true,
    value: enquiry[name],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setEnquiry((prev) => ({ ...prev, [name]: event.target.value })),
    className: fieldStyles,
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!canSendOnline) return setStatus("prepared");

    setStatus("sending");
    try {
      await sendEnquiry(enquiry);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const isForm = status === "editing" || status === "sending";

  return (
    <div
      aria-live="polite"
      className="self-start bg-white p-6 text-ink sm:p-10 lg:p-12"
    >
      {status === "sent" && (
        <div>
          <h2 className="title text-2xl lg:text-3xl">Enquiry sent</h2>
          <p className="mt-3 text-slate">
            Thank you, {enquiry.name}. We typically respond within 24 hours.
          </p>
        </div>
      )}

      {(status === "failed" || status === "prepared") && (
        <>
          <ManualHandOff
            text={formatEnquiry(enquiry)}
            failed={status === "failed"}
          />
          <button
            type="button"
            onClick={() => setStatus("editing")}
            className="mt-6 min-h-11 cursor-pointer font-semibold underline underline-offset-4"
          >
            Edit enquiry
          </button>
        </>
      )}

      {isForm && (
        <form onSubmit={submit} className="space-y-8">
          <h2 className="title text-2xl lg:text-3xl">Tell us what you need</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            <Field id="name" label="Name">
              <input {...bind("name")} autoComplete="name" />
            </Field>
            <Field id="email" label="Email">
              <input {...bind("email")} type="email" autoComplete="email" />
            </Field>
          </div>
          <Field id="subject" label="Subject">
            <input {...bind("subject")} />
          </Field>
          <Field id="message" label="Message">
            <textarea
              {...bind("message")}
              rows={5}
              placeholder="Vessel name, port, arrival date and what you need"
            />
          </Field>
          <button
            type="submit"
            disabled={status === "sending"}
            className={`${buttonStyles("hull")} disabled:opacity-60`}
          >
            {status === "sending"
              ? "Sending…"
              : canSendOnline
                ? "Send enquiry"
                : "Prepare enquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
