import { PageMeta } from "@/components/ui/PageMeta";
import { Hero } from "./sections/Hero";
import { Introduction } from "./sections/Introduction";
import { Leadership } from "./sections/Leadership";
import { PortCall } from "./sections/PortCall";
import { Safety } from "./sections/Safety";
import { ServicesGallery } from "./sections/ServicesGallery";

export default function HomePage() {
  return (
    <>
      <PageMeta description="Dolfs provides complete chandling, supply, and vessel support across Nigeria’s ports, delivering reliability, safety, and speed in every operation." />
      <Hero />
      <Introduction />
      <ServicesGallery />
      <PortCall />
      <Leadership />
      <Safety />
    </>
  );
}
