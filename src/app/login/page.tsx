'use client';

import Image from "next/image";
import LoginForm from "@/components/LoginForm";
import BirdMonk from "@/assets/birdMonk.png";

export default function LoginPage () {

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#ffe8d7] via-[#ffd1b0] to-[#f8b08b] px-4 py-10 sm:px-6 lg:px-10">
            <div className="pointer-events-none absolute inset-0 bg-white/10 backdrop-blur-3xl" />
            <div className="pointer-events-none absolute left-[-5%] top-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
            <div className="pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full bg-[#ff8a45]/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/30 via-white/10 to-transparent" />

            <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] items-center rounded-[40px] border border-white/20 bg-white/10 shadow-[0_30px_90px_rgba(15,23,42,0.18)] backdrop-blur-2xl p-10">
                <div className="relative flex items-center justify-center">
                    <LoginForm />
                </div>
                <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-[32px] bg-white/10 blur-2xl" />
                    <div className="relative z-10">
                        <Image 
                            src={BirdMonk}
                            alt="BirdMonk"
                            className="relative z-10 max-w-full rounded-[32px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    )

}