'use client';

import Link from "next/link";

type ButtonProps = {
  label: string;
  className?: string;
  hasOnClickEvent?: boolean;
  onClickEvent?: () => void;
  buttonHasLink?: boolean;
  buttonLink?: string;
};

export default function Button({
  label,
  className,
  hasOnClickEvent = false,
  onClickEvent,
  buttonHasLink = false,
  buttonLink,
}: ButtonProps) {
  const handleClick = () => {
    if (hasOnClickEvent && onClickEvent) {
      onClickEvent();
      return;
    }
  };

  const baseClass = `${className || ""} relative overflow-hidden inline-flex items-center justify-center rounded-full px-5 py-3 font-medium text-white shadow-md transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl active:scale-95 before:absolute before:inset-0 before:rounded-full before:bg-white/10 before:opacity-0 before:transition before:duration-300 hover:before:opacity-100 after:absolute after:inset-0 after:rounded-full after:opacity-0 after:blur-xl after:transition after:duration-500 hover:after:opacity-100`;

  if (buttonHasLink && buttonLink) {
    return (
      <Link
        href={buttonLink}
        className={`${baseClass} after:bg-white/40`}
        onClick={handleClick}
      >
        <span className="relative z-10">{label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`${baseClass} after:bg-white/30`}
      onClick={handleClick}
    >
      <span className="relative z-10">{label}</span>
    </button>
  );
}