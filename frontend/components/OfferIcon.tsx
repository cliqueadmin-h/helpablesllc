const icons = {
  check: 'M12 2 3.5 5.5v6c0 5 4.2 8.4 8.5 10.5 4.3-2.1 8.5-5.5 8.5-10.5v-6L12 2ZM8 12l2.7 2.7L16 9',
  quote: 'M4 5h16v16H4zM8 3v4m8-4v4m-8 4h8m-8 5h4m3 0h1',
  phone:
    'M3 4a1 1 0 0 1 1-1h4l2 5-2.5 2a16 16 0 0 0 6.5 6.5l2-2.5 5 2v4a1 1 0 0 1-1 1C11 21 3 13 3 4ZM14 3q7 0 7 7m-7-3q3 0 3 3',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 5h4',
  chart: 'M3 3v18h18M8 16v-5m5 5V6m5 10V9',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  search: 'M20.5 20.5 16 16m2-6a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM7 10l2 2 4-4',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  rocket:
    'M9 15 6 12Q11 1 22 2q1 11-10 16zM8 9l-4 1-2 4 5-1m8 3-1 4-4 2 1-5M6 17l-3 4 4-2M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  left: 'm15 5-7 7 7 7',
  right: 'm9 5 7 7-7 7',
  pause: 'M9 5v14m6-14v14',
  play: 'm7 4 12 8-12 8z',
  tick: 'M4 12l5 5L20 6',
  fail: 'M6 6l12 12M6 18 18 6',
  bug: 'M7 13a5 5 0 0 1 10 0v3a5 5 0 1 1-10 0zM9 9V7a3 3 0 1 1 6 0v2m-3 5v7M3 9l4 2m-4 4h4m-4 6 4-3m14-9-4 2m4 4h-4m4 6-4-3',
  mail: 'M2 5h20v14H2zM2 6l10 7L22 6',
  branch:
    'M6 8v8m0-8a3 3 0 1 0 0-6 3 3 0 1 0 0 6Zm0 14a3 3 0 1 0 0-6 3 3 0 1 0 0 6Zm12-14a3 3 0 1 0 0-6 3 3 0 1 0 0 6Zm0 0c0 7-12 2-12 8',
};
export default function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'pause' ? 3 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
