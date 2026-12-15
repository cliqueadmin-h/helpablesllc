import type { Metadata } from 'next';
import AutoCareGallery from './AutoCareGallery';
import Link from 'next/link';
import { consultationHref } from '@/lib/sales-offer';

const title = 'AutoCare | A repair shop’s pickup promise | Helpables';
const description = 'Watch how Helpables connected booking, parts, approvals and payment in a system the automotive service provider owns and operates.';
const url = 'https://helpables.io/work/autocare';
const poster = '/work/autocare.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, siteName: 'Helpables', type: 'website',
    images: [{ url: poster, width: 1280, height: 720, alt: 'AutoCare customer and technician apps' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [poster] },
};

const steps = [
  ['00:00', 'The pickup promise', 'Maya books a brake inspection on her phone. Elena checks her in and assigns Marcus to Bay 2. They all see the same 3:30 PM pickup time.'],
  ['00:50', 'A decision for the customer', 'Marcus shares a photo and a voice note. Maya opens a text link, approves the $468 brake repair and declines the optional filter.'],
  ['02:00', 'A part runs 45 minutes late', 'Waiting would move pickup to 4:15. The shop’s agents check local stock and bay availability. Sam verifies a matching kit nearby. Elena approves a schedule change and Maya gets an update.'],
  ['02:50', 'The handoff at the desk', 'Marcus completes the quality checks. Finance matches the bill to the approved work. In this example, the car is ready at 3:18 PM and Maya pays the agreed $468.'],
  ['03:50', 'The owner’s view', 'The owner checks progress against a daily goal. Administrators manage staff access and can see who approved each change.'],
  ['04:30', 'Who runs the system', 'Helpables built and deployed the software in the client’s environment. The client owns the source code, data and infrastructure, and runs the agents under its own policies.'],
];

export default function AutoCareProject() {
  return (
    <article className="sales-hero bg-[#f9faf9] text-slate-950 dark:bg-[#0c1519] dark:text-white">
      <div className="container-custom py-10 sm:py-16">
        <header className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <p className="font-semibold text-emerald-800 dark:text-emerald-300">Delivered client project · AutoCare</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">The part is late. Can the car still be ready by 3:30?</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Helpables built and deployed seven connected apps for an automotive service provider. The team can find another part, adjust the schedule and keep the customer informed without changing the approved price.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">We use the name AutoCare to protect our client’s identity. The video uses example visit details to show the workflow.</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a className="sales-button" href="#apps">Explore 24 screens <span aria-hidden="true">↓</span></a>
              <Link className="font-semibold underline underline-offset-4" href={consultationHref}>Discuss your workflow</Link>
            </div>
          </div>
          <figure className="min-w-0">
            <video aria-label="AutoCare project walkthrough" aria-describedby="video-description" className="aspect-video w-full rounded-2xl bg-black shadow-xl" width="1280" height="720" controls playsInline preload="none" poster={poster}>
              <source src="/work/autocare.mp4" type="video/mp4" />
              <a href="/work/autocare.mp4">Open the MP4</a>
            </video>
            <figcaption id="video-description" className="mt-3 flex flex-wrap justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span>5 min · On-screen text and music</span>
              <a className="underline underline-offset-4" href="/work/autocare.mp4">Open video</a>
            </figcaption>
          </figure>
        </header>
        <AutoCareGallery />
        <section className="my-12 rounded-2xl bg-[#0b352d] p-6 text-white sm:p-10">
          <h2 className="text-3xl font-semibold tracking-tight">Outcome as a Service in the workshop</h2>
          <p className="mt-4 max-w-4xl text-lg leading-8 text-emerald-50">A customer wants to know when the car will be ready and what it will cost. Those two commitments guide the work. The shop’s own agents look for alternatives when a delay threatens either one. Employees decide which plan to use, and the customer decides what work to approve.</p>
        </section>
        <section>
          <h2 className="text-3xl font-semibold tracking-tight">Follow one repair through the shop</h2>
          <ol className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {steps.map(([time, heading, story]) => (
              <li key={time} className="border-t border-slate-200 pt-5 dark:border-slate-700">
                <p className="font-semibold tabular-nums text-emerald-800 dark:text-emerald-300">{time}</p>
                <h3 className="my-2 text-xl font-semibold">{heading}</h3>
                <p className="leading-7 text-slate-600 dark:text-slate-300">{story}</p>
              </li>
            ))}
          </ol>
        </section>
        <footer className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-700">
          <h2 className="text-3xl font-semibold tracking-tight">What promise does your business make?</h2>
          <p className="my-4 text-lg">Tell us what usually gets in the way. We’ll help you map the workflow and decide where automation can help.</p>
          <Link href={consultationHref} className="sales-button">Talk to Helpables <span aria-hidden="true">→</span></Link>
        </footer>
      </div>
    </article>
  );
}
