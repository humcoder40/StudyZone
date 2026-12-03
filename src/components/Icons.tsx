import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 18, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

export function HomeIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h5v-5.5h4V20h5V9.5" />
    </Svg>
  );
}

export function PathIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" />
    </Svg>
  );
}

export function FlameIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 3c.5 3-1.5 4.5-3 6.5A6 6 0 0 0 12 21a6 6 0 0 0 6-6c0-2.5-1.2-4.2-2.5-5.5-.4 1.5-1 2.3-2 3C14 9 13.500 5.500 12 3Z" />
    </Svg>
  );
}

export function BoltIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </Svg>
  );
}

export function TrophyIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" />
      <path d="M12 13v4M8.500 20h7M10 17h4" />
    </Svg>
  );
}

export function StarIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m12 3 2.700 5.600 6.100.800-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.800L12 3Z" />
    </Svg>
  );
}

export function MenuIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </Svg>
  );
}

export function CloseIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Svg>
  );
}

export function ChevronLeftIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m14.500 6-6 6 6 6" />
    </Svg>
  );
}

export function ChevronRightIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m9.500 6 6 6-6 6" />
    </Svg>
  );
}

export function ArrowRightIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m5 12.500 4.500 4.500L19 7.500" />
    </Svg>
  );
}

export function LockIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="5" y="11" width="14" height="9" rx="2.500" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Svg>
  );
}

export function BookIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M12 6.500C10.500 5 8 4.500 4 4.500V18c4 0 6.500.500 8 2 1.500-1.500 4-2 8-2V4.500c-4 0-6.500.500-8 2Z" />
      <path d="M12 6.500V20" />
    </Svg>
  );
}

export function PencilIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
      <path d="m13.500 6.500 4 4" />
    </Svg>
  );
}

export function TargetIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.500" />
      <circle cx="12" cy="12" r="4.500" />
      <circle cx="12" cy="12" r="0.800" fill="currentColor" />
    </Svg>
  );
}

export function StudentIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="m2.500 9 9.500-4.500L21.500 9 12 13.500 2.500 9Z" />
      <path d="M6.500 11v4.500c1.500 1.500 3.300 2.200 5.500 2.200s4-.700 5.500-2.200V11" />
      <path d="M21.500 9v5" />
    </Svg>
  );
}

export function ParentIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <circle cx="8.500" cy="7" r="3" />
      <circle cx="17.500" cy="10" r="2.200" />
      <path d="M2.500 20c0-3.500 2.700-6 6-6s6 2.500 6 6" />
      <path d="M15 16.200c.700-.500 1.600-.700 2.500-.700 2.300 0 4 1.700 4 4.500" />
    </Svg>
  );
}

export function TeacherIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 9h6M7 12h3.500M9 20l3-4 3 4" />
    </Svg>
  );
}

export function LogoutIcon(p: IconProps) {
  return (
    <Svg {...p}>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M10 8 6 12l4 4M6 12h10" />
    </Svg>
  );
}

/** StudyZone mark: open book with a gold spark. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <rect width="40" height="40" rx="11" fill="#e8a017" />
      <path
        d="M20 14.500c-2.200-2-5.500-2.700-9.500-2.700V26c4 0 7.300.700 9.500 2.700 2.200-2 5.500-2.700 9.500-2.700V11.800c-4 0-7.300.700-9.500 2.700Z"
        fill="#fcf8ee"
        stroke="#062f22"
        strokeWidth="1.800"
        strokeLinejoin="round"
      />
      <path d="M20 14.500v14.200" stroke="#062f22" strokeWidth="1.800" />
      <path
        d="m29.500 4.500.900 2.300 2.300.900-2.300.900-.900 2.300-.900-2.300-2.300-.900 2.300-.900.900-2.300Z"
        fill="#062f22"
      />
    </svg>
  );
}
