import ProductFeatures from "@/components/animata/features/product-features";
import SectionHeader from "@/components/ui/SectionHeader";
import { WHAT_I_BUILD } from "@/data/portfolioData";

export default function WhatIBuildSection() {
  return (
    <section
      id="what-i-build"
      className="border-t border-[#141619]/8 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="What I Build"
          title="Web Systems & Reliable Backends"
          subtitle="From B2B GST invoicing and CRDT editors to double-entry transaction APIs."
        />

        <ProductFeatures items={WHAT_I_BUILD} />
      </div>
    </section>
  );
}
