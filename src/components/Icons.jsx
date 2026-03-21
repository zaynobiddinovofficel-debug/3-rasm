export function BellIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.5 17.5a2.5 2.5 0 1 1-5 0m9-1.5H5l1.5-2.5V9a5.5 5.5 0 1 1 11 0v4.5L18.5 16z"
      />
    </svg>
  );
}

export function HeartIcon({ filled = false, color = 'currentColor', ...props }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M12 21s-6.7-4.2-9.3-9C-.2 7.2 2.1 2.7 6.5 3c2 .1 3.5 1.4 4.5 2.8C12.5 4.4 14 3 16 3c4.4-.3 6.8 4.2 3.8 9-2.6 4.8-7.8 9-7.8 9z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20.5s-6.5-4-8.9-8.6C1.1 8.5 3.4 4.4 7.2 4.1c2.3-.2 3.9 1.3 4.8 2.9.9-1.6 2.5-3.1 4.8-2.9 3.8.3 6.1 4.4 4.1 7.8C18.5 16.5 12 20.5 12 20.5z"
      />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m20 20-3.5-3.5m1-4.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z" />
    </svg>
  );
}

export function FilterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M7 12h10M10 18h4" />
    </svg>
  );
}

export function ArrowLeftIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m14 6-6 6 6 6" />
    </svg>
  );
}

export function StarIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="m12 2.5 2.7 6 6.3.5-4.8 4.2 1.4 6.2-5.6-3.4-5.6 3.4 1.4-6.2-4.8-4.2 6.3-.5L12 2.5z" />
    </svg>
  );
}

export function FlameIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3s2 2.4 2 4.8S12 12 12 12s-2-1.7-2-4.2S12 3 12 3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.5 7.5c1.8 1.8 3 3.8 3 6.2A6.5 6.5 0 0 1 12 20a6.5 6.5 0 0 1-6.5-6.3c0-2.3 1.1-4.2 2.8-6"
      />
    </svg>
  );
}

export function ClockIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l2.5 1.5" />
    </svg>
  );
}

export function HomeIcon({ filled = false, color = 'currentColor', ...props }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M12 3 3 11h3v8h12v-8h3z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4 4 11v8h5v-5h6v5h5v-8z" />
    </svg>
  );
}

export function BagIcon({ filled = false, color = 'currentColor', ...props }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M7 7V6a5 5 0 0 1 10 0v1h2v13H5V7h2zm2 0h6V6a3 3 0 0 0-6 0v1z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" {...props}>
      <rect x="5" y="7" width="14" height="12" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 7V6a3 3 0 0 1 6 0v1" />
    </svg>
  );
}

export function UserIcon({ filled = false, color = 'currentColor', ...props }) {
  return filled ? (
    <svg viewBox="0 0 24 24" fill={color} {...props}>
      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2c-3.5 0-7 1.8-7 4v1h14v-1c0-2.2-3.5-4-7-4Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 19a7 7 0 0 1 14 0" />
    </svg>
  );
}
