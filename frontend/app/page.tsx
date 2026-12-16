import Image from 'next/image';
import Link from 'next/link';
import { CapabilitySection, ConsultationSection, FaqSection, OutcomeSection, OzSSection } from '@/components/SalesSections';
import { consultationHref } from '@/lib/sales-offer';

export default function Home() {
  return (
    <div className="bg-[#f9faf9] dark:bg-[#0c1519]">
      <section className="sales-hero">
        <div className="container-custom grid items-center gap-9 py-10 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
          <div>
            <p className="mb-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              Outcomes as Services (OzS)
            </p>
            <h1 className="max-w-2xl text-[2.65rem] font-semibold leading-[1.05] tracking-[-0.055em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4rem]">
              Buy outcomes. Not just software.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
              Helpables builds AI-native systems around the results your business needs. Keep control of your data and knowledge, adapt your software as needs change, and measure success against agreed outcomes.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href={consultationHref} className="sales-button">
                Define your outcome <span aria-hidden="true">→</span>
              </Link>
              <a href="#ozs" className="rounded-sm font-semibold text-emerald-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-emerald-300">
                Explore the OzS approach
              </a>
            </div>
          </div>
          <Link
            href="/work/autocare"
            className="group block overflow-hidden rounded-2xl border border-emerald-800/30 bg-white shadow-xl transition hover:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:border-emerald-300/30 dark:bg-[#102621]"
          >
            <div className="flex items-center justify-between gap-2 px-5 py-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              <span>Featured client project</span>
              <span>5 min video</span>
            </div>
            <Image src="/work/autocare.jpg" alt="Customer and technician views of the AutoCare service visit" width={1280} height={720} priority unoptimized className="w-full" />
            <div className="p-5 sm:p-6">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">AutoCare · From booking to pickup</h2>
              <p className="mt-2 leading-6 text-slate-600 dark:text-slate-300">See how a repair team can keep a pickup promise when a part runs late.</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-emerald-800 group-hover:underline dark:text-emerald-300">
                Watch the project walkthrough <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      <OzSSection />
      <OutcomeSection />
      <CapabilitySection />

      <section className="border-t border-slate-200 py-14 dark:border-slate-800 sm:py-16">
        <div className="container-custom">
          <article className="grid gap-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-[#29483f] dark:bg-[#102621] sm:p-9 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-12">
            <div>
              <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Engineering evidence · Built for Helpables</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Website inquiry notifications
              </h2>
            </div>
            <div className="space-y-3 leading-7 text-slate-700 dark:text-slate-300">
              <p>Our contact workflow captures the inquiry before attempting to notify our team. Temporary delivery failures can be retried, and duplicate notification attempts are blocked.</p>
              <p>We tested that a rejected notification leaves the inquiry saved and that a replay uses the same delivery key.</p>
            </div>
          </article>
        </div>
      </section>

      <FaqSection />
      <ConsultationSection />
    </div>
  );
}
