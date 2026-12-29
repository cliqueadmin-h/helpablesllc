import Image from 'next/image';
import Link from 'next/link';
import { ConsultationSection } from '@/components/SalesSections';
import { teammates } from '@/lib/teammates';
import OfferHero from '@/components/OfferHero';
import Icon from '@/components/OfferIcon';

export default function Home() {
  return (
    <div className="bg-[#f9faf9] dark:bg-[#0c1519]">
      <OfferHero />

      <section id="workforce" className="scroll-mt-20 border-t border-slate-200 py-12 dark:border-white/10 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="solutions" className="scroll-mt-24 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Meet your AI workforce.</h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-600 dark:text-slate-300">Choose a task. Our engineers set up and test your AI teammate, while you control what it can do.</p>
            </div>
            <Link href="/services" className="shrink-0 font-semibold text-emerald-800 hover:underline dark:text-emerald-300">All solutions <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="mt-7 grid gap-x-10 border-t border-slate-200 dark:border-white/10 md:grid-cols-2">
            {teammates.filter(item => item.id !== 'app-rescue').map(item => (
              <li key={item.id} className="border-b border-slate-200 dark:border-white/10">
                <Link href={'/solutions/' + item.id} className="group flex items-start gap-4 rounded-sm px-1 py-4 transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:hover:bg-white/[0.04]">
                  <span className="mt-0.5 shrink-0 text-emerald-800 dark:text-emerald-300"><Icon name={item.icon} size={22}/></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold tracking-tight text-slate-950 dark:text-white">{item.title}</span>
                    <span className="mt-1 block text-sm leading-5 text-slate-600 dark:text-slate-300">{item.outcome}</span>
                  </span>
                  <span className="mt-1 shrink-0 text-emerald-800 transition-transform group-hover:translate-x-0.5 dark:text-emerald-300" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="app-rescue" className="scroll-mt-20 border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#101e22] sm:py-16">
        <div className="container-custom grid items-center gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Featured client project</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">AutoCare: from booking to pickup.</h2>
            <p className="mt-4 max-w-lg leading-7 text-slate-600 dark:text-slate-300">See how a repair team can keep a pickup promise when a part runs late.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/work/autocare" className="sales-button">Watch the walkthrough <span aria-hidden="true">→</span></Link>
              <Link href="/solutions/app-rescue" className="font-semibold text-emerald-800 hover:underline dark:text-emerald-300">Explore AI App Rescue</Link>
            </div>
          </div>
          <Link href="/work/autocare" aria-label="Watch the AutoCare project walkthrough" className="group block overflow-hidden rounded-xl border border-slate-200 transition hover:border-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:border-white/10">
            <Image src="/work/autocare.jpg" alt="Customer and technician views of the AutoCare service visit" width={1280} height={720} unoptimized className="h-auto w-full transition-transform duration-300 motion-safe:group-hover:scale-[1.02]" />
          </Link>
        </div>
      </section>

      <section id="ozs" className="scroll-mt-24 border-y border-emerald-200 bg-emerald-50/70 py-10 dark:border-emerald-900/50 dark:bg-[#102621] sm:py-12">
        <div className="container-custom flex flex-col items-start justify-between gap-5 md:flex-row md:items-center md:gap-12">
          <div>
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Our approach</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">Outcomes as Services (OzS)</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-700 dark:text-slate-300">We start with the result your business needs, choose the right technology and agree on how to measure success. Your data and business knowledge remain under your control.</p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <Link href="/services#ozs" className="font-semibold text-emerald-800 hover:underline dark:text-emerald-300">Explore the OzS framework <span aria-hidden="true">→</span></Link>
            <Link href="/blog/when-software-becomes-free-what-will-we-pay-for" className="text-sm font-medium text-slate-600 hover:underline dark:text-slate-300">Read our OzS philosophy</Link>
          </div>
        </div>
      </section>

      <ConsultationSection />
    </div>
  );
}
