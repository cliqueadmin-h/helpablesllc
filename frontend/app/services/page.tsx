import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import { CapabilitySection, ConsultationSection, FaqSection, OutcomeSection, OzSSection } from '@/components/SalesSections';
import { consultationHref } from '@/lib/sales-offer';

export async function generateMetadata(
  _params: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { openGraph } = await parent;
  const title = 'Outcome-led AI & Software Solutions | Helpables';
  const description = 'Explore outcome-led software engineering, sovereign intelligence, automation, reliable AI agents and modernization tailored to your business.';

  return {
    title,
    description,
    alternates: { canonical: '/services' },
    openGraph: { ...openGraph, title, description, url: '/services' },
  };
}

export default function ServicesPage() {
  return (
    <div className="bg-[#f9faf9] dark:bg-[#0c1519]">
      <section className="sales-hero">
        <div className="container-custom py-14 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            Engineering for the outcomes that matter.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Choose the business problem, not a software package. We design the right combination of custom software, existing platforms and AI, then agree on how delivery will be measured.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href={consultationHref} className="sales-button">Define your outcome <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <OutcomeSection />
      <OzSSection />
      <CapabilitySection />
      <FaqSection />
      <ConsultationSection />
    </div>
  );
}
