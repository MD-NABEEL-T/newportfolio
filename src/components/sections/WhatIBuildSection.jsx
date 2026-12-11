import ProductFeatures from "@/components/animata/features/product-features";
import SectionHeader from "@/components/ui/SectionHeader";
import { WHAT_I_BUILD } from "@/data/portfolioData";

export default function WhatIBuildSection() {
  return (
    <section
      id="what-i-build"
      className="border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="What I Build"
          title="Practical Web Systems & Reliable Backends"
          subtitle="Three areas I've shipped real code in — from B2B GST invoicing and CRDT editors to double-entry transaction APIs."
        />

        <ProductFeatures items={WHAT_I_BUILD} />
      </div>
    </section>
  );
}
