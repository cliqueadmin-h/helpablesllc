import Link from 'next/link';
import { capabilities, consultationHref, outcomes } from '@/lib/sales-offer';

export function OutcomeSection() {
  return (
    <section id="solutions" className="scroll-mt-24 border-t border-slate-200 py-16 dark:border-slate-800 sm:py-20">
      <div className="container-custom">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">What we can help you achieve</h2>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Each engagement begins with your objective and an explicit definition of success. These capabilities can be combined around a single outcome.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map(item => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">{item.title}</h3>
              <p className="mt-3 text-xl font-semibold leading-snug text-slate-950 dark:text-white">{item.outcome}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.approach}</p>
              <div className="my-5 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-700 dark:border-slate-700 dark:text-slate-300"><strong>How we can measure it:</strong> {item.evidence}</div>
              <Link href={`/contact?offer=${item.id}`} className="mt-auto w-fit font-semibold text-emerald-800 hover:underline dark:text-emerald-300">Discuss this outcome <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const principles = [
  ['Own what matters', 'Keep business records, policies and institutional knowledge portable and under your control. Agree on source rights, access, hosting and exit arrangements before implementation.'],
  ['Make technology replaceable', 'Choose AI models, agents, interfaces and platforms for the job. Reuse SaaS where it makes sense; replace or retire software when it no longer serves the objective.'],
  ['Make results verifiable', 'Agree on a baseline, success criteria, evidence and exception handling. Define responsibilities and commercial terms around what can realistically be measured and controlled.'],
];

const stages = [
  ['Define', 'Agree on the objective, baseline, constraints and responsibilities.'],
  ['Engineer', 'Build or integrate the right system with security, access and portability in mind.'],
  ['Verify', 'Use agreed acceptance tests and operational evidence to assess results.'],
  ['Evolve', 'Improve, operate or hand off the system as agreed; preserve your ability to change providers.'],
];

export function OzSSection() {
  return (
    <section id="ozs" className="scroll-mt-24 border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-[#101e22] sm:py-20">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">Outcomes as Services (OzS)</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Your business is the constant. Software can change.</h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-300">Traditional subscriptions often sell access to a tool. OzS starts with the result the tool should produce. As AI makes tailored engineering more accessible, businesses can choose systems that fit their needs rather than reshape themselves around a vendor.</p>
            <Link href="/blog/when-software-becomes-free-what-will-we-pay-for" className="mt-5 inline-flex font-semibold text-emerald-800 hover:underline dark:text-emerald-300">Read our OzS philosophy <span aria-hidden="true">→</span></Link>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl bg-emerald-800 p-5 text-white"><h3 className="font-semibold">Measurable outcomes</h3><p className="mt-1 text-sm text-emerald-50">Accepted results, evidence and accountability</p></div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-slate-900 dark:border-emerald-800 dark:bg-[#193d32] dark:text-white"><h3 className="font-semibold">Adaptable technology</h3><p className="mt-1 text-sm">Applications, agents, workflows and models</p></div>
            <div className="rounded-xl border border-slate-300 bg-slate-100 p-5 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white"><h3 className="font-semibold">Customer-controlled foundation</h3><p className="mt-1 text-sm">Data, identity, policies and organizational knowledge</p></div>
          </div>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {principles.map(([title, description]) => <article key={title} className="border-t border-emerald-600 pt-5"><h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></article>)}
        </div>
        <h3 className="mt-12 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">From objective to evidence</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map(([title, description]) => <article key={title} className="rounded-xl border border-slate-200 p-5 dark:border-slate-700"><h4 className="font-semibold text-emerald-800 dark:text-emerald-300">{title}</h4><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p></article>)}
        </div>
      </div>
    </section>
  );
}

export function CapabilitySection() {
  return (
    <section className="border-t border-slate-200 py-16 dark:border-slate-800 sm:py-20">
      <div className="container-custom">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          The engineering behind the outcomes
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.title} className="border-t border-slate-200 py-5 dark:border-slate-700">
              <div aria-hidden="true" className="mb-4 h-1 w-8 rounded-full bg-emerald-500" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-3 max-w-sm text-slate-600 dark:text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConsultationSection() {
  return (
    <section className="border-t border-slate-200 bg-emerald-50 py-14 dark:border-slate-800 dark:bg-[#102621] sm:py-16">
      <div className="container-custom flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
            What outcome would change your business?
          </h2>
          <p className="mt-3 max-w-xl text-slate-700 dark:text-slate-300">
            Start with the business objective. Together we can define the baseline, delivery approach, acceptance criteria and a commercial model suited to the work.
          </p>
        </div>
        <Link href={consultationHref} className="sales-button shrink-0">
          Define your outcome <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}


const serviceQuestions = [
  ['How is OzS different from SaaS?', 'SaaS typically provides access to an application. OzS begins with an agreed result and evidence of delivery. We can use SaaS, custom software or AI together whenever they are the right fit.'],
  ['Who controls the data and software?', 'We design for customer control and portability. Hosting, source rights, model providers, data export and exit arrangements are established in each engagement.'],
  ['How do commercial terms work?', 'We agree on scope, baseline, success criteria, responsibilities and fees before starting. Where outcomes are measurable and within our control, milestone or outcome-linked terms can be considered; external costs are identified separately.'],
  ['Can you work with our existing systems?', 'Yes. We start from your current workflow and evaluate integration, modernization or replacement based on practical value, risk and maintenance cost.'],
];

export function FaqSection() {
  return (
    <section className="border-t border-slate-200 py-14 dark:border-slate-800">
      <div className="container-custom">
        <h2 className="mb-5 text-3xl font-semibold text-slate-950 dark:text-white">Before you start</h2>
        {serviceQuestions.map(([question, answer]) => (
          <details key={question} className="border-t border-slate-200 py-4 dark:border-slate-700">
            <summary className="cursor-pointer font-semibold text-emerald-800 dark:text-emerald-300">{question}</summary>
            <p className="mt-2 max-w-2xl text-slate-700 dark:text-slate-300">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
