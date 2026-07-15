'use client';

import { useMemo, useState } from "react";
import Image from "next/image";
import { Heart, Sparkles, Star, Rocket, Share2, MoveRight } from "lucide-react";

type ImageProps = {
    imageSource: string;
    imageAltAttribute: string;
}

type SocialIconsProps = {
    iconName: string;
    icons: React.ReactNode;
}

type BadgeProps = {
    badgeLabel: string;
    badgeBgColor: string;
    badgePosition?: string;
    badgeClass?: string;
    badgeHasDot: boolean;
    dotBg?: string;
}

type CardProps = {
    className?: string;
    cardType: string;
    cardHasImage: boolean;
    image?: ImageProps;
    title: string;
    description: string;
    hasShareButton: boolean;
    hasSocialIcons: boolean;
    socialIcons?: SocialIconsProps[];
    hasBadge: boolean;
    badgePoperties?: BadgeProps[];
    variant?: "default" | "pointer" | "tilt" | "fullImage" | "glass" | "bouncy" | "aurora";
    backgroundImage?: string;
    imageMode?: "inline" | "background";
}

export default function DynamicCard({
    className,
    cardType,
    cardHasImage,
    image,
    title,
    description,
    hasShareButton,
    hasSocialIcons,
    socialIcons,
    hasBadge = false,
    badgePoperties,
    variant = "default",
    backgroundImage,
    imageMode = "inline"
}: CardProps) {
    const [pointer, setPointer] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const motionStyle = useMemo(() => {
        if (variant === "tilt") {
            return {
                transform: isHovered
                    ? `perspective(1000px) rotateX(${pointer.y * -6}deg) rotateY(${pointer.x * 6}deg) translateY(-4px)`
                    : "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)",
                boxShadow: isHovered
                    ? `0 24px 80px rgba(99,102,241,0.22)`
                    : "0 20px 80px rgba(15,23,42,0.18)",
            };
        }

        if (variant === "pointer") {
            return {
                background: isHovered
                    ? `radial-gradient(circle at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(255,255,255,0.65), rgba(129,140,248,0.35) 35%, rgba(255,255,255,0.16) 70%, rgba(255,255,255,0.08) 100%)`
                    : undefined,
            };
        }

        if (variant === "glass") {
            return {
                transform: isHovered
                    ? `translate(${(pointer.x - 0.5) * 8}px, ${(pointer.y - 0.5) * 8}px)`
                    : "translate(0px, 0px)",
                boxShadow: isHovered
                    ? `0 20px 70px rgba(15,23,42,0.2)`
                    : "0 20px 80px rgba(15,23,42,0.18)",
            };
        }

        if (variant === "fullImage") {
            return {
                transform: isHovered
                    ? `translate(${(pointer.x - 0.5) * 6}px, ${(pointer.y - 0.5) * 6}px)`
                    : "translate(0px, 0px)",
            };
        }

        if (variant === "bouncy") {
            return {
                transform: isHovered
                    ? `translate(${(pointer.x - 0.5) * 10}px, ${(pointer.y - 0.5) * 10}px)`
                    : "translate(0px, 0px)",
                boxShadow: isHovered
                    ? "0 20px 70px rgba(236, 72, 153, 0.22)"
                    : "0 20px 80px rgba(15,23,42,0.18)",
            };
        }

        if (variant === "aurora") {
            return {
                transform: isHovered
                    ? `translate(${(pointer.x - 0.5) * 8}px, ${(pointer.y - 0.5) * 8}px)`
                    : "translate(0px, 0px)",
            };
        }

        return {};
    }, [isHovered, pointer.x, pointer.y, variant]);

    const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        setPointer({ x, y });
    };

    return (
        <div
            className={`${className} group relative overflow-hidden rounded-[28px] border border-white/30 bg-white/20 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2`}
            style={motionStyle}
            onMouseMove={handlePointerMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setPointer({ x: 0, y: 0 });
            }}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.45),_transparent_45%)]" />
            <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-fuchsia-400/20 blur-3xl transition-all duration-700 ease-out group-hover:scale-125" />
            <div className="absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl transition-all duration-700 ease-out group-hover:scale-125" />
            <div className="absolute inset-0 transition-all duration-500 ease-out" style={variant === "pointer" ? { background: motionStyle.background } : undefined} />

            {(variant === "fullImage" || variant === "glass") && (backgroundImage || (image && image.imageSource)) && (
                <div className={`absolute inset-0 ${variant === "glass" ? "scale-105 blur-xl brightness-50" : ""}`}>
                    <Image
                        src={backgroundImage || image!.imageSource}
                        alt={image?.imageAltAttribute || title}
                        fill
                        className={`object-cover transition-transform duration-700 ease-out ${variant === "glass" ? "opacity-70" : "opacity-90"}`}
                    />
                </div>
            )}

            {variant === "bouncy" && (
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute left-[10%] top-[20%] h-16 w-16 rounded-full bg-pink-400/70 blur-2xl animate-[bounce_2.2s_ease-in-out_infinite]" />
                    <div className="absolute bottom-[15%] right-[12%] h-20 w-20 rounded-full bg-cyan-400/70 blur-2xl animate-[bounce_2.8s_ease-in-out_infinite]" />
                    <div className="absolute left-[40%] top-[10%] h-12 w-12 rounded-full bg-fuchsia-500/70 blur-2xl animate-[bounce_2.4s_ease-in-out_infinite]" />
                </div>
            )}

            {variant === "aurora" && (
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.3),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(236,72,153,0.25),transparent_35%)] animate-pulse" />
                    <div className="absolute left-[5%] top-[15%] h-32 w-32 rounded-full border border-white/20 bg-white/10 blur-3xl" />
                    <div className="absolute bottom-[10%] right-[8%] h-40 w-40 rounded-full border border-cyan-200/20 bg-cyan-300/10 blur-3xl" />
                </div>
            )}

            <div className={`relative z-10 space-y-4 ${variant === "fullImage" || variant === "glass" ? "text-white" : "text-slate-700"} ${variant === "aurora" || variant === "bouncy" && "text-slate-700"}`}>
                {cardHasImage && image && image.imageSource && imageMode === "inline" && (
                    <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/20 p-2 shadow-inner">
                        <Image
                            src={image.imageSource}
                            alt={`${image.imageAltAttribute ? image.imageAltAttribute : "Image"}`}
                            width={100}
                            height={100}
                            className="h-40 w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>
                )}

                {hasBadge && badgePoperties && badgePoperties.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {badgePoperties.map((badge, index) => (
                            <div
                                key={`${badge.badgeLabel}-${index}`}
                                className={`flex items-center gap-1 rounded-full border border-white/30 px-3 py-1 text-sm font-medium backdrop-blur-md transition-transform duration-300 hover:scale-105 ${badge.badgeClass || ""} ${badge.badgePosition === "right"
                                    ? "ml-auto"
                                    : badge.badgePosition === "left"
                                    ? "mr-auto"
                                    : badge.badgePosition === "center"
                                    ? "m-auto"
                                    : "mr-auto"}`}
                                style={{ backgroundColor: `${badge.badgeBgColor}20` }}
                            >
                                {badge.badgeHasDot && (
                                    <span
                                        className="block h-2 w-2 rounded-full"
                                        style={{ backgroundColor: `${badge.dotBg ? badge.dotBg : badge.badgeBgColor}` }}
                                    />
                                )}
                                <span>{badge.badgeLabel}</span>
                            </div>
                        ))}
                    </div>
                )}

                <div className="space-y-2">
                    <h3 className="text-lg font-semibold tracking-wide">
                        {cardType} {title}
                    </h3>
                    <p className="text-sm leading-6">
                        {description}
                    </p>
                </div>

                {(hasShareButton || hasSocialIcons) && (
                    <div className="flex items-center justify-between pt-2">
                        {hasShareButton && (
                            <button className="rounded-full border border-white/40 bg-white/30 px-3 py-1 text-sm backdrop-blur-md transition hover:bg-white/50">
                                Share
                            </button>
                        )}
                        {hasSocialIcons && socialIcons && socialIcons.length > 0 && (
                            <div className="flex gap-2">
                                {socialIcons.map((icon, index) => (
                                    <span key={`${icon.iconName}-${index}`} className="rounded-full border border-white/40 bg-white/30 p-2 backdrop-blur-md">
                                        {icon.iconName === "heart" && <Heart size={16} />}
                                        {icon.iconName === "spark" && <Sparkles size={16} />}
                                        {icon.iconName === "star" && <Star size={16} />}
                                        {icon.iconName === "rocket" && <Rocket size={16} />}
                                        {icon.iconName === "share" && <Share2 size={16} />}
                                        {icon.iconName === "arrow" && <MoveRight size={16} />}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {variant === "glass" && (
                <div className="absolute inset-0 rounded-[28px] border border-white/20 bg-white/10 backdrop-blur-2xl" />
            )}
        </div>
    )
}