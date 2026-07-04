// A small, hand-picked line-icon set. Keeping this in one file avoids
// pulling in an icon font/library just for a dozen glyphs, and keeps every
// icon visually consistent (1.75 stroke, rounded caps).
const PATHS = {
  grid: 'M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z',
  people: 'M8 11a3 3 0 100-6 3 3 0 000 6zm8 0a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 2.7-5 6-5s6 2 6 5M14 20c0-2.6 2-4.6 4.5-5 2 .3 3.5 2.2 3.5 5',
  book: 'M4 5.5C4 4.7 4.7 4 5.5 4H12v16H5.5A1.5 1.5 0 014 18.5v-13zM20 5.5c0-.8-.7-1.5-1.5-1.5H12v16h6.5a1.5 1.5 0 001.5-1.5v-13z',
  clipboard: 'M9 4h6a1 1 0 011 1v1h1.5A1.5 1.5 0 0119 7.5v11A1.5 1.5 0 0117.5 20h-11A1.5 1.5 0 015 18.5v-11A1.5 1.5 0 016.5 6H8V5a1 1 0 011-1zM9 12l2 2 4-4',
  chart: 'M4 20V10m6 10V4m6 16v-7',
  badge: 'M12 2l2.4 1.7 2.9-.2 1 2.7 2.5 1.5-.9 2.8.9 2.8-2.5 1.5-1 2.7-2.9-.2L12 17l-2.4 2.3-2.9.2-1-2.7-2.5-1.5.9-2.8-.9-2.8 2.5-1.5 1-2.7 2.9.2L12 2z',
  user: 'M12 12a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM4 21c0-4 3.6-7 8-7s8 3 8 7',
  bell: 'M6 9a6 6 0 1112 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9zM10 19a2 2 0 004 0',
  chevronDown: 'M6 9l6 6 6-6',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  plus: 'M12 5v14M5 12h14',
  pencil: 'M4 20l.9-3.6L16.6 4.7a1.5 1.5 0 012.1 0l.6.6a1.5 1.5 0 010 2.1L7.6 19.1 4 20z',
  trash: 'M4 7h16M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7m2 0l-.7 12a2 2 0 01-2 1.9H9.7a2 2 0 01-2-1.9L7 7',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M4 12l5 5L20 6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.4 5.3A10.6 10.6 0 0122 12s-1.2 2.4-3.4 4.3M6.3 7.7C4.4 9.1 3 12 3 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.6',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  logout: 'M9 21H6a2 2 0 01-2-2V5a2 2 0 012-2h3M16 17l5-5-5-5M21 12H9',
  exclamation: 'M12 8v5M12 17h.01',
  mail: 'M4 6h16v12H4V6zm0 0l8 7 8-7',
  lock: 'M6 11V8a6 6 0 1112 0v3M5 11h14v9H5v-9z',
  calendar: 'M7 3v3M17 3v3M4 9h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z',
  inbox: 'M4 12h4l2 3h4l2-3h4M4 12l1.4-6.3A1 1 0 016.4 5h11.2a1 1 0 011 .7L20 12M4 12v6a1 1 0 001 1h14a1 1 0 001-1v-6',
  personX: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3 2.7-5 6-5s6 2 6 5M17 8l4 4m0-4l-4 4'
}

const Icon = ({ name, size = 18, ...rest }) => {
  const d = PATHS[name]
  if (!d) return null
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d={d} />
    </svg>
  )
}

export default Icon
