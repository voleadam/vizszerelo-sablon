// Original VízPont pictograms. SPDX-License-Identifier: MIT
const blue = "var(--color-blue)"

const symbols = {
  vizszereles: <>
    <path d="M5 15h5v17H5zM10 19h8v-3h10v3h4a9 9 0 0 1 9 9v1h-8v-1a2 2 0 0 0-2-2h-3v3H18v-3h-8M23 16V9M16 9h14" />
    <path fill={blue} stroke="none" d="M37 32s-4.5 5.3-4.5 8a4.5 4.5 0 0 0 9 0C41.5 37.3 37 32 37 32Z"/>
  </>,
  gazszereles: <>
    <rect x="10" y="7" width="28" height="32" rx="5"/>
    <path d="M20 7V3h8v4M16 39v5m8-5v5m8-5v5M10 30h28M16 34.5h3m10 0h3"/>
    <path fill={blue} stroke="none" d="M23 11c0 5-6 7-5 12 1 6 11 6 12-1 .4-2-.5-4-2-6 0 2-1 3-2 3 1-3 0-6-3-8Z"/>
  </>,
  futesszereles: <>
    <path d="M8 24H4v-6m36 12h4v8h-4M13 38v4m22-4v4"/>
    {[8,16,24,32].map(x => <rect key={x} x={x} y="16" width="8" height="22" rx="3.5"/>)}
    <path stroke={blue} d="M15 11c3-4-3-4 0-8m9 8c3-4-3-4 0-8m9 8c3-4-3-4 0-8"/>
  </>,
  furdoszoba: <>
    <path d="M8 25V10a5 5 0 0 1 10 0m-5 4a5 5 0 0 1 10 0H13ZM6 29l2 5a8 8 0 0 0 8 5h16a8 8 0 0 0 8-5l2-5m-29 10-2 4m24-4 2 4"/>
    <rect x="3" y="25" width="42" height="4" rx="2"/>
    <path stroke={blue} d="M14 18l-1 2m5-2v3m4-3 1 2"/>
  </>,
  konyha: <>
    <path d="M12 24V12a7 7 0 0 1 14 0v1m-3 0h6M8 24v-5H5m29 5v-4h5M3 24h42M6 24v6a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6v-6M21 36v7h6v-7"/>
    <path stroke={blue} d="M26 17v4m-10 9h16"/>
  </>,
  padlofutes: <>
    <path d="m3 25 21-11 21 11-21 11L3 25Zm0 7 21 11 21-11"/>
    <path stroke={blue} d="m12 25 12-6 5 2.5-12 6 5 2.5 12-6M15 12c3-4-3-4 0-8m9 5c3-3-3-4 0-7m9 10c3-4-3-4 0-8"/>
  </>,
}

export type ServiceIconName = keyof typeof symbols

export function ServiceIcon({name, size = 44}: {name: ServiceIconName; size?: number}) {
  return <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true"
    fill="none" stroke="#0c1b35" style={{strokeWidth: 2.6}} strokeLinecap="round" strokeLinejoin="round">
    {symbols[name]}
  </svg>
}
