const PATHS = {
  clear: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <g strokeLinecap="round">
        <line x1="12" y1="1.5" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22.5" />
        <line x1="1.5" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22.5" y2="12" />
        <line x1="4.5" y1="4.5" x2="6.2" y2="6.2" />
        <line x1="17.8" y1="17.8" x2="19.5" y2="19.5" />
        <line x1="4.5" y1="19.5" x2="6.2" y2="17.8" />
        <line x1="17.8" y1="6.2" x2="19.5" y2="4.5" />
      </g>
    </>
  ),
  clouds: (
    <path d="M7 18a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 17 8.5a4 4 0 0 1-1 7.9H7Z" />
  ),
  fog: (
    <g strokeLinecap="round">
      <path d="M4 9.5a4.5 4.5 0 0 1 8.4-2.25A4 4 0 0 1 17.5 11" />
      <line x1="3" y1="15" x2="21" y2="15" />
      <line x1="5" y1="19" x2="19" y2="19" />
    </g>
  ),
  drizzle: (
    <g strokeLinecap="round">
      <path d="M7 14.5a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 17 5a4 4 0 0 1-1 7.9H7Z" />
      <line x1="8" y1="18" x2="7" y2="21" />
      <line x1="12" y1="18" x2="11" y2="21" />
      <line x1="16" y1="18" x2="15" y2="21" />
    </g>
  ),
  rain: (
    <g strokeLinecap="round">
      <path d="M7 13.5a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 17 4a4 4 0 0 1-1 7.9H7Z" />
      <line x1="7" y1="17" x2="5.5" y2="21.5" />
      <line x1="12" y1="17" x2="10.5" y2="21.5" />
      <line x1="17" y1="17" x2="15.5" y2="21.5" />
    </g>
  ),
  snow: (
    <g strokeLinecap="round">
      <path d="M7 12.5a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 17 3a4 4 0 0 1-1 7.9H7Z" />
      <g>
        <line x1="8" y1="16" x2="8" y2="21" />
        <line x1="5.8" y1="18.5" x2="10.2" y2="18.5" />
        <line x1="16" y1="16" x2="16" y2="21" />
        <line x1="13.8" y1="18.5" x2="18.2" y2="18.5" />
      </g>
    </g>
  ),
  thunder: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 13.5a4.5 4.5 0 0 1-.5-8.97A5.5 5.5 0 0 1 17 4a4 4 0 0 1-1 7.9H7Z" />
      <path d="M13 14l-3.5 5h3L11 23l4.5-6h-3z" fill="currentColor" stroke="none" />
    </g>
  )
};

export default function WeatherIcon({ family = 'clear', size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {PATHS[family] ?? PATHS.clear}
    </svg>
  );
}
