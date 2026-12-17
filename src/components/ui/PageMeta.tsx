import { site } from "@/config/site";

interface PageMetaProps {
  title?: string;
  description: string;
}

/** React hoists these tags into <head>. */
export function PageMeta({ title, description }: PageMetaProps) {
  return (
    <>
      <title>
        {title
          ? `${title} | ${site.name}`
          : `${site.name} | Marine services across West Africa`}
      </title>
      <meta name="description" content={description} />
    </>
  );
}
