import { PageMeta } from "@/components/ui/PageMeta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import vessel from "@/assets/images/vessel-bow.webp";
import { paths } from "@/config/navigation";

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page not found"
        description="This page could not be found."
      />
      <PageHeader
        image={vessel}
        title="This page is off the chart"
        intro="The link may be old, or the address mistyped."
      >
        <div className="mt-9">
          <ButtonLink to={paths.home}>Back to home</ButtonLink>
        </div>
      </PageHeader>
    </>
  );
}
