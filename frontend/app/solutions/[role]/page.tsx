import Link from 'next/link';
import { notFound } from 'next/navigation';
import { teammates, teammateById } from '@/lib/teammates';

type Props = { params: { role: string } };

export const dynamicParams = false;
export const generateStaticParams = () => teammates.map(({ id }) => ({ role: id }));

export function generateMetadata({ params }: Props) {
  const item = teammateById(params.role);
  if (!item) notFound();
  const title = item.title + ' | Helpables';
  const url = '/solutions/' + item.id;
  return {
    title,
    description: item.outcome,
    alternates: { canonical: url },
    openGraph: { title, url, description: item.outcome },
  };
}

export default function Service({ params }: Props) {
  const item = teammateById(params.role);
  if (!item) notFound();
  return (
    <article className="sales-hero dark:bg-[#0c1519]">
      <div className="container-custom py-14 lg:py-24">
        <Link
          href={item.id === 'app-rescue' ? '/#app-rescue' : '/#workforce'}
          className="text-emerald-800 dark:text-emerald-300"
        >
          ← Back to Helpables
        </Link>
        <h1 className="mt-10 text-4xl tracking-tight sm:text-6xl">{item.title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed">{item.outcome}</p>
        <div className="my-12 grid gap-8 md:grid-cols-3">
          {[
            ['How it works', item.task],
            ['Example scenario', item.example],
            ['What you receive', item.result],
          ].map(([title, body]) => (
            <section key={title} className="border-t border-slate-300 pt-6 dark:border-slate-600">
              <h2 className="mb-3 text-xl">{title}</h2>
              <p className="leading-7 text-slate-600 dark:text-slate-300">{body}</p>
            </section>
          ))}
        </div>
        <Link className="sales-button" href={'/contact?team=' + item.id}>
          Discuss {item.title} →
        </Link>
      </div>
    </article>
  );
}
