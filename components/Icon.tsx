import type { ReactNode, SVGProps } from "react";

type IconName =
  | "conversation"
  | "medication"
  | "family"
  | "adult"
  | "telehealth"
  | "testing"
  | "arrow"
  | "phone"
  | "location"
  | "shield"
  | "clock"
  | "check";

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  const paths: Record<IconName, ReactNode> = {
    conversation: <><path d="M4 5.5h16v10H9l-5 4v-14Z"/><path d="M8 9h8M8 12h5"/></>,
    medication: <><path d="m8.2 4.2 11.6 11.6a3.5 3.5 0 0 1-5 5L3.2 9.2a3.5 3.5 0 0 1 5-5Z"/><path d="m9 10 5-5M10.3 16.3l6-6"/></>,
    family: <><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c.7-4.2 2.5-6.2 5.5-6.2s4.8 2 5.5 6.2M13.5 15.2c1-.8 2.1-1.2 3.5-1.2 2.5 0 4 1.7 4.5 5"/></>,
    adult: <><circle cx="12" cy="7" r="3.2"/><path d="M5 21c.9-5 3.2-7.5 7-7.5s6.1 2.5 7 7.5"/></>,
    telehealth: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M9.5 9.5h5M12 7v5"/></>,
    testing: <><path d="M9 3h6M10 3v5l-5 9a2.7 2.7 0 0 0 2.4 4h9.2a2.7 2.7 0 0 0 2.4-4l-5-9V3"/><path d="M7.7 16h8.6"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    phone: <path d="M7.5 3.5 10 8 7.8 9.7c1.2 2.6 3.2 4.6 5.8 5.8l1.7-2.2 4.5 2.5-.8 3c-.3 1.2-1.4 2-2.6 1.9C9.2 20 4 14.8 3.3 7.6 3.2 6.4 4 5.3 5.2 5l2.3-.6Z"/>,
    location: <><path d="M20 10c0 5.4-8 11-8 11S4 15.4 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    shield: <><path d="M12 3 20 6v5.4c0 4.8-3.1 8.1-8 9.6-4.9-1.5-8-4.8-8-9.6V6l8-3Z"/><path d="m9 12 2 2 4-4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  };

  return <svg {...common} {...props}>{paths[name]}</svg>;
}
