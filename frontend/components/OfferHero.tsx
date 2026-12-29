'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './OfferIcon';
import s from './OfferHero.module.css';

const ads = [
  {
    id: 'qa-engineer',
    label: 'AI QA Engineer',
    short: 'AI QA',
    kicker: 'Software testing',
    icon: 'check',
    title: 'Hire an AI',
    accent: 'QA Engineer.',
    copy: 'Catch bugs before your customers do. We test your critical workflows with every release and show your team exactly how to reproduce each issue.',
    action: 'Hire an AI QA Engineer',
    more: 'How it works',
  },
  {
    id: 'app-rescue',
    label: 'AI App Rescue',
    short: 'App rescue',
    kicker: 'App rescue',
    icon: 'rocket',
    title: 'You vibe-coded it.',
    accent: 'Let’s launch it.',
    copy: 'Built with Lovable, Cursor or Replit? Our engineers review the code, fix launch blockers and guide your app from working demo to production.',
    action: 'Get my app launch-ready',
    more: 'See the process',
  },
  {
    id: 'sales-assistant',
    label: 'AI Sales Assistant',
    short: 'AI sales',
    kicker: 'Sales automation',
    icon: 'quote',
    title: 'From inbox to',
    accent: 'quote, faster.',
    copy: 'Turn emails, PDFs and WhatsApp requests into quotes. Your AI sales assistant matches items and flags missing details for your approval.',
    action: 'Automate my quotes',
    more: 'See an example',
  },
] as const;

function Waves() {
  return (
    <svg className={s.waves} viewBox="0 0 1440 680" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset=".42" stopColor="currentColor" stopOpacity=".22" />
          <stop offset=".68" stopColor="currentColor" stopOpacity=".92" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".46" />
        </linearGradient>
      </defs>
      {Array.from({ length: 56 }, (_, i) => (
        <path
          key={i}
          d={`M0 ${610 - i * 2} C 450 ${710 - i * 6}, 570 ${180 + i * 8}, 935 ${300 + i * 3.4} S 1295 ${580 - i * 11}, 1530 ${90 + i * 4.9}`}
          stroke="url(#ribbon)"
          fill="none"
          strokeWidth={i % 8 === 0 ? 1.3 : 0.75}
          opacity={0.32 + 0.52 * Math.cos(i / 18) ** 2}
        />
      ))}
    </svg>
  );
}

function Example({ index }: { index: number }) {
  const qa = index === 0,
    rescue = index === 1;
  const items = qa
    ? ['Account sign-in', 'Add to cart', 'Checkout retry']
    : rescue
      ? ['User authentication', 'Payment integration', 'Production build']
      : ['Hex bolts · M8 × 75', 'Lock nuts · M8', 'Flat washers · M8'];
  return (
    <div className={s.example} aria-hidden="true">
      <div className={s.panel}>
        <div className={s.top}>
          <Icon name={ads[index].icon} size={22} />
          <b>{qa ? 'Test report' : rescue ? 'Launch review' : 'Draft quotation'}</b>
          <small>Sample</small>
        </div>
        <div className={s.inside}>
          <div className={s.meta}>
            <Icon name={index === 2 ? 'mail' : 'branch'} size={15} />
            {qa ? 'checkout / release 2.4' : rescue ? 'main / release 1.0' : 'RFQ-1048 / parts list.pdf'}
          </div>
          <div className={s.stats}>
            <strong>{qa ? '47' : rescue ? '12' : '3'}</strong>
            {qa ? 'tests passed' : rescue ? 'checks passed' : 'items matched'}
            <span>{qa ? '1 failed' : rescue ? 'Ready to ship' : '$146.00'}</span>
          </div>
          {qa ? (
            <div className={s.bars}>
              {Array.from({ length: 48 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          ) : rescue ? (
            <div className={s.pipeline}>
              {['Review', 'Repair', 'Verify'].map((step) => (
                <span key={step}>
                  <Icon name="tick" size={14} />
                  {step}
                </span>
              ))}
            </div>
          ) : (
            <div className={s.headings}>
              <span>Catalog item</span>
              <span>Qty × Unit price</span>
            </div>
          )}
          {items.map((item, i) => (
            <div className={s.row} key={item}>
              <i>
                <Icon name={qa && i === 2 ? 'fail' : 'tick'} size={13} />
              </i>
              {item}
              <span>
                {index === 2
                  ? ['200 × $0.48', '200 × $0.15', '400 × $0.05'][i]
                  : qa && i === 2
                    ? 'Failed'
                    : 'Passed'}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.alert}>
        <i>
          <Icon name={qa ? 'bug' : rescue ? 'rocket' : 'file'} size={22} />
        </i>
        <div>
          <b>{qa ? 'Duplicate order on retry' : rescue ? 'Ready for release' : 'Ready for your approval'}</b>
          <span>
            {qa
              ? 'Bug report · 4 steps to reproduce'
              : rescue
                ? 'Build verified · Rollback plan saved'
                : '3 catalog matches · Pricing verified'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OfferHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [hover, setHover] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<number[] | null>(null);
  const active = playing && visible && !hover;
  const ad = ads[index];

  function select(n: number) {
    setPlaying(false);
    setIndex((n + ads.length) % ads.length);
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPlaying(!motion.matches);
    updateMotion();
    motion.addEventListener('change', updateMotion);
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    if (root.current) observer.observe(root.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setIndex((index + 1) % ads.length), 10000);
    return () => clearTimeout(timer);
  }, [index, active]);

  return (
    <section
      className={s.hero}
      data-slide={index}
      aria-label="Featured services"
      aria-roledescription="carousel"
      ref={root}
      onFocusCapture={(e) => {
        if (e.target.matches(':focus-visible') && e.target.tagName === 'A') setPlaying(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          select(index + (e.key === 'ArrowLeft' ? -1 : 1));
        }
      }}
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}
    >
      <Waves />
      <div className="container-custom relative">
        <div
          className={s.stage}
          aria-live={playing ? 'off' : 'polite'}
          aria-atomic="true"
          onPointerEnter={(e) => setHover(e.pointerType === 'mouse')}
          onPointerLeave={() => setHover(false)}
        >
          <div key={ad.id} className={s.copy}>
            <div className={s.kicker}>
              <span />
              {ad.kicker}
            </div>
            <h1>
              {ad.title}
              <br />
              <em>{ad.accent}</em>
            </h1>
            <p>{ad.copy}</p>
            <div className={s.actions}>
              <Link href={'/contact?team=' + ad.id}>
                {ad.action} <Icon name="arrow" size={18} />
              </Link>
              <Link href={'/solutions/' + ad.id}>
                {ad.more} <Icon name="right" size={15} />
              </Link>
            </div>
          </div>
          <Example key={index} index={index} />
        </div>
        <div className={s.controls}>
          <div className={s.options}>
            {ads.map((item, i) => (
              <button
                key={item.id}
                aria-label={item.label}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <Icon name={item.icon} size={19} />
                <span>{item.label}</span>
                <strong>{item.short}</strong>
              </button>
            ))}
          </div>
          <div className={s.arrows}>
            <button
              aria-label={playing ? 'Pause rotation' : 'Start rotation'}
              onClick={() => setPlaying(!playing)}
            >
              <Icon name={playing ? 'pause' : 'play'} size={15} />
            </button>
            <button aria-label="Previous service" onClick={() => select(index - 1)}>
              <Icon name="left" size={17} />
            </button>
            <button aria-label="Next service" onClick={() => select(index + 1)}>
              <Icon name="right" size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
