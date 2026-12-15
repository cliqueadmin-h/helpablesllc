'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

const screens = [
  [1, 'Customer', 'Open the vehicle page'],
  [2, 'Customer', 'Book a service visit'],
  [6, 'Service advisor', 'Review arrivals and pickups'],
  [7, 'Service advisor', 'Assign the car to Bay 2'],
  [9, 'Technician', 'Start the next job'],
  [10, 'Technician', 'Share a photo and voice note'],
  [8, 'Service advisor', 'Review the estimate'],
  [17, 'Customer', 'Open the estimate by text'],
  [4, 'Customer', 'Choose which work to approve'],
  [18, 'Customer', 'Check the approved total'],
  [3, 'Customer', 'Track the repair'],
  [19, 'Technician', 'Report a late delivery'],
  [12, 'Parts', 'Find a matching kit nearby'],
  [20, 'Service advisor', 'Compare the new schedule'],
  [21, 'Customer', 'Confirm the pickup time'],
  [11, 'Technician', 'Sign off the quality check'],
  [13, 'Finance', 'Match the bill to the approval'],
  [5, 'Customer', 'Pay for the repair'],
  [22, 'Customer', 'Get a receipt and set a reminder'],
  [23, 'Finance', 'Reconcile the payment'],
  [14, 'Owner', 'Check progress for the day'],
  [15, 'Owner', 'Review the plan for tomorrow'],
  [16, 'Administration', 'Manage staff access'],
  [24, 'Administration', 'Review the decisions on this job'],
] as const;

type Screen = typeof screens[number];
const roles = ['All apps', ...Array.from(new Set(screens.map(s => s[1])))];
const source = (s: Screen) => '/work/autocare-screens/screen-' + String(s[0]).padStart(2, '0') + '.jpg';
const control = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-700 text-2xl hover:bg-emerald-100 hover:text-emerald-950 focus-visible:outline-2 disabled:opacity-30 dark:border-emerald-300';

export default function AutoCareGallery() {
  const [role, setRole] = useState('All apps');
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number, number] | null>(null);
  const list = screens.filter(s => role === 'All apps' || s[1] === role);
  const active = list[current];
  const move = (step: number) => setCurrent(i => (i + step + list.length) % list.length);
  const position = (current + 1) + ' / ' + list.length;
  const gestures = {
    onTouchStart(e: React.TouchEvent) {
      start.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
    },
    onTouchEnd(e: React.TouchEvent) {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current[0];
      const dy = e.changedTouches[0].clientY - start.current[1];
      start.current = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
    },
  };

  const controls = (
    <div className="flex shrink-0 items-center gap-3">
      <button type="button" className={control} disabled={list.length < 2} onClick={() => move(-1)} aria-label="Previous screen">←</button>
      <span className="min-w-[4rem] text-center font-semibold tabular-nums">{position}</span>
      <button type="button" className={control} disabled={list.length < 2} onClick={() => move(1)} aria-label="Next screen">→</button>
    </div>
  );

  return (
    <section id="apps" aria-label="AutoCare app screens" aria-roledescription="carousel"
      className="mt-12 scroll-mt-24 border-t border-slate-200 pt-9 dark:border-slate-700"
      onKeyDown={event => {
        if (event.target instanceof HTMLSelectElement) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Explore the seven apps</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Browse all 24 screens in visit order or choose a role.</p>
        </div>
        <select aria-label="Filter by role" className="sales-field max-w-[14rem]" value={role}
          onChange={event => { setRole(event.target.value); setCurrent(0); }}>
          {roles.map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-emerald-800/30 bg-[#0b352d] text-white">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm font-semibold text-emerald-200">{active[1]}</p>
            <h3 className="mt-1 text-xl font-semibold sm:text-2xl">{active[2]}</h3>
          </div>
          {controls}
        </div>
        <div {...gestures} className="relative flex items-center justify-center gap-7 overflow-hidden px-3 pb-5 sm:px-6 sm:pb-7">
          {[-1,0,1].map(offset => {
            const s = list[(current + offset + list.length) % list.length];
            const side = offset !== 0;
            if (side && (list.length < 3 || [6,8,12,13,16,20,23,24].includes(active[0]))) return null;
            return (
              <button key={offset} type="button" aria-label={side ? 'View ' + s[2] : 'Enlarge ' + s[2]}
                className={side ? 'relative hidden h-[360px] w-[28%] opacity-60 transition hover:opacity-100 lg:block' : 'relative block h-[min(62vh,560px)] min-h-[320px] w-full cursor-zoom-in'}
                onClick={() => side ? move(offset) : dialog.current?.showModal()}>
                <Image key={s[0]} alt={s[1] + ' — ' + s[2]} src={source(s)} fill unoptimized draggable={false} className="select-none object-contain" />
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 px-5 py-4 sm:px-8">
          <div className="flex flex-1 gap-1" aria-hidden="true">
            {list.map((s,i) => <span key={s[0]} className={'h-1.5 max-w-8 flex-1 rounded-full ' + (i === current ? 'bg-emerald-300' : 'bg-white/25')} />)}
          </div>
          <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={() => dialog.current?.showModal()}>View full screen</button>
        </div>
      </div>
      <dialog ref={dialog} aria-label="Full screen app gallery" className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none bg-[#071b18] p-0 text-white backdrop:bg-black/80">
        <div className="flex h-full flex-col gap-4 p-4 sm:px-8">
          <div className="flex items-center justify-between gap-2">
            <p aria-live="polite" className="font-semibold">{active[1]} · {active[2]}</p>
            <button type="button" className={control} aria-label="Close full screen" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div {...gestures} className="relative min-h-0 flex-1">
            <Image key={active[0]} alt={active[2]} src={source(active)} fill unoptimized draggable={false} className="select-none object-contain" />
          </div>
          <div className="flex justify-center pb-3">{controls}</div>
        </div>
      </dialog>
    </section>
  );
}
