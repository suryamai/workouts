'use client';

import Button from "@/components/Button";

export default function ButtonPage() {
  const buttons = [
    {
      label: "Primary Action",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Primary action triggered"),
      className: "bg-indigo-600 shadow-indigo-300 after:bg-indigo-200/60",
    },
    {
      label: "Success Pulse",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Success action triggered"),
      className: "bg-emerald-500 shadow-emerald-300 after:bg-emerald-200/60",
    },
    {
      label: "Warning Glow",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Warning action triggered"),
      className: "bg-amber-500 shadow-amber-300 after:bg-amber-200/60",
    },
    {
      label: "Danger Shift",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Danger action triggered"),
      className: "bg-rose-500 shadow-rose-300 after:bg-rose-200/60",
    },
    {
      label: "Sky Lift",
      hasOnClickEvent: true,
      onClickEvent: () => alert("Sky action triggered"),
      className: "bg-sky-500 shadow-sky-300 after:bg-sky-200/60",
    },
    {
      label: "View Docs",
      hasOnClickEvent: false,
      buttonHasLink: true,
      buttonLink: "/dynamic-cards",
      className: "bg-violet-600 shadow-violet-300 after:bg-violet-200/60",
    },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.2),_transparent_40%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_45%,_#fdf2f8_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
            Animated Button Gallery
          </p>
          <h1 className="text-3xl font-semibold text-slate-800 sm:text-4xl">
            A colorful set of action buttons with motion and links
          </h1>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {buttons.map((button, index) => (
            <Button
              key={`${button.label}-${index}`}
              label={button.label}
              hasOnClickEvent={button.hasOnClickEvent}
              className={button.className}
              onClickEvent={button.onClickEvent}
              buttonHasLink={button.buttonHasLink}
              buttonLink={button.buttonLink}
            />
          ))}
        </div>
      </div>
    </div>
  );
}