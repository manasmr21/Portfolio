const paths = {
  screen: "M3 4h18v13H3z M8 21h8m-4-4v4",
  shield:
    "M12 2 3.8 5v6c0 5 3.7 8.8 8.2 11 4.5-2.2 8.2-6 8.2-11V5z M8.5 12l2.5 2.5 5-5",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  store:
    "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0",
  compute:
    "M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  receipt: "M5 3h14v18l-3-2-4 2-4-2-3 2z M9 8h6m-6 4h6",
  person: "M16 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0 M4 21v-2c0-6 16-6 16 0v2",
  printer: "M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z",
  port: "M8 3v6m8-6v6m-11 0h14v2a7 7 0 0 1-14 0zM12 18v4",
  queue: "m12 2 10 5-10 5L2 7z M2 12l10 5 10-5M2 17l10 5 10-5",
  route: "M5 2v13a4 4 0 0 0 4 4h11m-4-4 4 4-4 4M5 13l6-7h9m-4-4 4 4-4 4",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  mail: "M2 5h20v14H2z M2 6l10 7L22 6",
  signal:
    "M10 12a2 2 0 1 1 4 0 2 2 0 1 1-4 0M7 7a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16",
  chat: "M3 4h18v13H9l-6 4zM7 9h10m-10 4h6",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7",
  play: "m6 4 13 8-13 8z",
  pause: "M7 4h3v16H7zM14 4h3v16h-3z",
  replay: "M3 11a9 9 0 1 1 2 7M3 4v7h7",
  reset: "M5 5h14v14H5z",
  down: "m6 9 6 6 6-6",
  terminal: "m4 5 7 7-7 7m9-1h7",
  architecture: "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4",
  timeline: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  close: "M5 5l14 14M5 19 19 5",
};
export function Icon({
  name,
  size = 16,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === "play" || name === "pause" ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
