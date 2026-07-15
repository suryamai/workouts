'use client';

import DynamicCard from "@/components/DynamicCard";

type CardVariant = "default" | "pointer" | "tilt" | "fullImage" | "glass" | "bouncy" | "aurora";

export default function DynamicCards() {
    const cards: Array<{
        title: string;
        description: string;
        cardType: string;
        hasShareButton: boolean;
        hasSocialIcons: boolean;
        hasBadge: boolean;
        image?: {
            imageSource: string;
            imageAltAttribute: string;
        };
        badgePoperties?: Array<{
            badgeLabel: string;
            badgeBgColor: string;
            badgeHasDot: boolean;
            dotBg?: string;
            badgeClass?: string;
            badgePosition?: string;
        }>;
        socialIcons?: Array<{ iconName: string; icons: string }>;
        variant: CardVariant;
        backgroundImage?: string;
        imageMode?: "inline" | "background";
    }> = [
        {
            title: "Aurora Glow",
            description: "A luminous card experience with glassy depth and animated motion.",
            cardType: "productCard",
            hasShareButton: true,
            hasSocialIcons: true,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Modern product"
            },
            badgePoperties: [
                {
                    badgeLabel: "New",
                    badgeBgColor: "#8b5cf6",
                    badgeHasDot: true,
                    dotBg: "#a78bfa"
                },
                {
                    badgeLabel: "Premium",
                    badgeBgColor: "#06b6d4",
                    badgeHasDot: true,
                    dotBg: "#67e8f9"
                }
            ],
            socialIcons: [
                { iconName: "heart", icons: "♥" },
                { iconName: "spark", icons: "✦" }
            ],
            variant: "pointer"
        },
        {
            title: "Nebula Flow",
            description: "Soft gradients and glass layers create a futuristic feel.",
            cardType: "featureCard",
            hasShareButton: false,
            hasSocialIcons: true,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Creative workspace"
            },
            badgePoperties: [
                {
                    badgeLabel: "Trending",
                    badgeBgColor: "#f43f5e",
                    badgeHasDot: true,
                    dotBg: "#fb7185"
                }
            ],
            socialIcons: [
                { iconName: "star", icons: "★" }
            ],
            variant: "tilt"
        },
        {
            title: "Luma Drift",
            description: "The surface lights up from the cursor and shifts with subtle motion.",
            cardType: "studioCard",
            hasShareButton: true,
            hasSocialIcons: false,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Creative studio"
            },
            badgePoperties: [
                {
                    badgeLabel: "Glow",
                    badgeBgColor: "#f59e0b",
                    badgeHasDot: true,
                    dotBg: "#fde68a"
                }
            ],
            variant: "pointer"
        },
        {
            title: "Orbit Lift",
            description: "This one leans and lifts as your cursor moves over it.",
            cardType: "motionCard",
            hasShareButton: false,
            hasSocialIcons: true,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Interactive product"
            },
            badgePoperties: [
                {
                    badgeLabel: "Motion",
                    badgeBgColor: "#10b981",
                    badgeHasDot: true,
                    dotBg: "#34d399"
                }
            ],
            socialIcons: [
                { iconName: "rocket", icons: "➜" }
            ],
            variant: "tilt"
        },
        {
            title: "Backdrop Story",
            description: "A full-size image fills the card surface with cinematic depth.",
            cardType: "immersiveCard",
            hasShareButton: true,
            hasSocialIcons: true,
            hasBadge: true,
            backgroundImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",
            badgePoperties: [
                {
                    badgeLabel: "Immersive",
                    badgeBgColor: "#f97316",
                    badgeHasDot: true,
                    dotBg: "#fdba74"
                }
            ],
            socialIcons: [
                { iconName: "share", icons: "share" }
            ],
            variant: "fullImage",
            imageMode: "background"
        },
        {
            title: "Glass Drift",
            description: "A soft blurred image sits behind a glassy panel that follows the cursor.",
            cardType: "glassCard",
            hasShareButton: false,
            hasSocialIcons: true,
            hasBadge: true,
            backgroundImage: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1000&q=80",
            badgePoperties: [
                {
                    badgeLabel: "Glass",
                    badgeBgColor: "#3b82f6",
                    badgeHasDot: true,
                    dotBg: "#93c5fd"
                }
            ],
            socialIcons: [
                { iconName: "arrow", icons: "arrow" }
            ],
            variant: "glass",
            imageMode: "background"
        }
    ];

    const extraCards = [
        {
            title: "Pulse Bloom",
            description: "A soft pulse ring glows and expands on hover.",
            cardType: "pulseCard",
            hasShareButton: true,
            hasSocialIcons: false,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Bright skyline"
            },
            badgePoperties: [
                {
                    badgeLabel: "Pulse",
                    badgeBgColor: "#ec4899",
                    badgeHasDot: true,
                    dotBg: "#f9a8d4"
                }
            ],
            variant: "pointer" as const
        },
        {
            title: "Halo Shift",
            description: "A floating halo follows the cursor for a dreamy effect.",
            cardType: "haloCard",
            hasShareButton: false,
            hasSocialIcons: true,
            hasBadge: true,
            image: {
                imageSource: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
                imageAltAttribute: "Mountain view"
            },
            badgePoperties: [
                {
                    badgeLabel: "Dream",
                    badgeBgColor: "#14b8a6",
                    badgeHasDot: true,
                    dotBg: "#5eead4"
                }
            ],
            socialIcons: [
                { iconName: "spark", icons: "spark" }
            ],
            variant: "tilt" as const
        },
        {
            title: "Bounce Burst",
            description: "Playful colored balls bounce across a vibrant burst background.",
            cardType: "bouncyCard",
            hasShareButton: true,
            hasSocialIcons: false,
            hasBadge: true,
            badgePoperties: [
                {
                    badgeLabel: "Bouncy",
                    badgeBgColor: "#f43f5e",
                    badgeHasDot: true,
                    dotBg: "#fb7185"
                }
            ],
            variant: "bouncy" as const
        },
        {
            title: "Aurora Wave",
            description: "A flowing aurora gradient pulses and drifts beneath the content.",
            cardType: "auroraCard",
            hasShareButton: false,
            hasSocialIcons: true,
            hasBadge: true,
            badgePoperties: [
                {
                    badgeLabel: "Aurora",
                    badgeBgColor: "#6366f1",
                    badgeHasDot: true,
                    dotBg: "#818cf8"
                }
            ],
            socialIcons: [
                { iconName: "star", icons: "star" }
            ],
            variant: "aurora" as const
        }
    ];

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.35),_transparent_45%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_50%,_#fdf2f8_100%)] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 text-center">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">
                        Liquid Glass Cards
                    </p>
                    <h1 className="text-3xl font-semibold text-slate-800 sm:text-4xl">
                        Dynamic cards with immersive motion and style
                    </h1>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {cards.map((card, index) => (
                        <DynamicCard
                            key={`${card.title}-${index}`}
                            cardType={card.cardType}
                            cardHasImage={Boolean(card.image)}
                            className="animate-[fadeIn_0.6s_ease-out]"
                            title={card.title}
                            description={card.description}
                            hasShareButton={card.hasShareButton}
                            hasSocialIcons={card.hasSocialIcons}
                            hasBadge={card.hasBadge}
                            image={card.image}
                            badgePoperties={card.badgePoperties}
                            socialIcons={card.socialIcons}
                            variant={card.variant}
                            backgroundImage={card.backgroundImage}
                            imageMode={card.imageMode}
                        />
                    ))}
                </div>

                <div className="mt-10">
                    <div className="mb-4 text-center">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                            Creative Add-ons
                        </p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                        {extraCards.map((card, index) => (
                            <DynamicCard
                                key={`${card.title}-${index}`}
                                cardType={card.cardType}
                                cardHasImage={Boolean(card.image)}
                                className="animate-[fadeIn_0.7s_ease-out]"
                                title={card.title}
                                description={card.description}
                                hasShareButton={card.hasShareButton}
                                hasSocialIcons={card.hasSocialIcons}
                                hasBadge={card.hasBadge}
                                image={card.image}
                                badgePoperties={card.badgePoperties}
                                socialIcons={card.socialIcons}
                                variant={card.variant}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}