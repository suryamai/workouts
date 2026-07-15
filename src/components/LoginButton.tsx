'use client';

import Link from "next/link";

type LoginButtonProps = {
    btnLabel: string;
    className: string;
    onClickEvent?: () => void;
    btnHasLink: boolean;
    btnLink?: string;
}

export default function LoginButton ({
    className,
    btnLabel,
    onClickEvent,
    btnHasLink,
    btnLink
}: LoginButtonProps) {
    const baseClass = `${className} w-full inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]`;

    if (btnHasLink && btnLink) {
        return (
            <Link href={btnLink} className={baseClass}>
                {btnLabel}
            </Link>
        );
    }

    return (
        <button
            type="button"
            className={baseClass}
            onClick={onClickEvent}
        >
            {btnLabel}
        </button>
    );
}