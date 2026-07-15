"use client";

import Button from "./Button";

type ButtonConfig = {
    label: string;
    className?: string;
    hasOnClickEvent?: boolean;
    onClickEvent?: () => void;
    buttonHasLink?: boolean;
    buttonLink?: string;
};

type CardProps = {
    title: string;
    description: string;
    hasImage?: boolean;
    imageSource?: string;
    buttons?: ButtonConfig[];
    customClass?: string;
};

export default function Cards({
    title,
    description,
    hasImage = false,
    imageSource,
    buttons = [],
    customClass
}: CardProps) {
    return (
        <div className={`${customClass ? customClass : ""} flex items-center justify-center h-screen bg-indigo-300`}>
            <div className="max-w-sm bg-gray-50 rounded-xl overflow-hidden shadow-lg p-12 space-y-4">
                {hasImage && imageSource ? <img src={imageSource} alt={title} /> : null}
                <div className="">
                    <h2 className="text-center text-lg font-bold">{title}</h2>
                    <p className="text-sm text-center text-[#1c1c1c]">{description}</p>
                </div>

                {buttons.length > 0 ? (
                    <div className={`${buttons.length > 1 ? "flex justify-between" : ""}`}>
                        {buttons.map((button, index) => (
                            <Button key={`${button.label}-${index}`} {...button} className="text-sm px-4 py-2 bg-indigo-300 rounded-lg hover:text-indigo-500 hover:bg-white border-2 border-transparent hover:border-indigo-500 transition-all" />
                        ))}
                    </div>
                ) : null}
            </div>
        </div>
    );
}