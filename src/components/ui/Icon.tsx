import type { SVGProps } from "react";

const paths: Record<string, React.ReactNode> = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />,
  whatsapp: <path d="M3 21l1.7-4.9A8.9 8.9 0 1 1 8 19.6L3 21Zm5.5-13.2c-.3 0-.8.1-1 .7-.4.9-.4 2 .6 3.6 1.3 2 3 3.4 5.4 4.1 1 .3 2-.1 2.4-.9.2-.4.2-.8 0-1l-1.6-.8c-.3-.1-.6 0-.8.2l-.6.7c-1.2-.5-2.3-1.5-2.9-2.7l.6-.6c.2-.2.3-.5.2-.8l-.7-1.7c-.1-.3-.4-.5-.7-.5h-.9Z" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  star: <path d="m12 2.8 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.4l6.2-.9Z" />,
  heart: <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6Z" />,
  teen: <><circle cx="12" cy="7" r="4" /><path d="M5 21v-1a7 7 0 0 1 14 0v1" /><path d="M16.5 3.5 18 2m-12.5 1.5L4 2" /></>,
  steering: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.5" /><path d="M3.5 10.5c3 .9 5.8.9 8.5.9s5.5 0 8.5-.9M12 14.5V21M9.6 13.4 5 18.5m9.4-5.1 4.6 5.1" /></>,
  flag: <path d="M5 21V4m0 0h11l-2 4 2 4H5" />,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  highway: <path d="M4 21 9 3m11 18L15 3m-3 3v2m0 4v2m0 4v2" />,
  refresh: <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8m0-5v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16m0 5v-5h5" />,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  language: <path d="M4 5h8M8 3v2m2 0c-.8 4-3.4 7-6 8.5M6 9c1 2 2.6 3.5 4.5 4.5M13 21l4-10 4 10m-6.8-3h5.6" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  stamp: <path d="M5 21h14M6 17h12v-3a2 2 0 0 0-2-2h-2.5l-.5-3a3 3 0 1 0-2 0l-.5 3H8a2 2 0 0 0-2 2Z" />,
  translate: <><path d="M3 5h7M6.5 3v2c0 3.5-1.8 6.3-3.5 7.5M5 8.5c.8 1.7 2.3 3 4 3.7" /><path d="m12 21 4.5-11L21 21m-7.3-3.5h5.6" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2.5" /><path d="M14 10h5m-5 4h3M4.5 17c.6-1.6 1.9-2.5 3.5-2.5s2.9.9 3.5 2.5" /></>,
  shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
  car: <><path d="M5 17H3v-5l2-5h14l2 5v5h-2" /><path d="M3 12h18" /><circle cx="7.5" cy="17" r="2" /><circle cx="16.5" cy="17" r="2" /><path d="M9.5 17h5" /></>,
  ticket: <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Zm10-2v12" />,
  plus: <path d="M12 5v14M5 12h14" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  quote: <path d="M10 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3m15-11h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v1a3 3 0 0 1-3 3" />,
  google: <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Zm-5.6-8c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.6ZM12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6Z" />,
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5", filled, ...rest }: { name: string; filled?: boolean } & SVGProps<SVGSVGElement>) {
  const solid = filled || name === "whatsapp" || name === "google";
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {paths[name] ?? paths.check}
    </svg>
  );
}
