'use client';

import FormFields from "./FormFields";

import LoginButton from "./LoginButton";

export default function LoginForm() {
    return (
        <div className="space-y-6 p-8 w-full rounded-[32px] bg-white/15 border border-white/20 shadow-[0_30px_90px_rgba(15,23,42,0.12)] backdrop-blur-3xl">
            <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.35em] text-orange-500">logo</p>
                <h1 className="text-3xl font-semibold text-slate-900">Login</h1>
                <p className="max-w-xl text-sm text-slate-600">Sign in with your credentials to continue to your dashboard with a polished glass UI experience.</p>
            </div>

            <div className="space-y-4">
                <FormFields
                    placeholder="username@gmail.com"
                    label="Email"
                    type="email"
                    fieldName="email"
                />
                <FormFields
                    placeholder="Please Enter Password"
                    label="Password"
                    type="password"
                    fieldName="password"
                />
            </div>

            <LoginButton
                btnLabel="Sign In"
                btnHasLink={false}
                className="bg-[#F25019] text-white"
                onClickEvent={() => console.log("Sign in clicked")}
            />

            <div className="space-y-3">
                <div className="flex items-center justify-center gap-3">
                    <button className="rounded-full bg-white/20 p-3 shadow-lg shadow-orange-100/30 transition hover:-translate-y-0.5 hover:shadow-orange-200/40" />
                    <button className="rounded-full bg-white/20 p-3 shadow-lg shadow-sky-100/30 transition hover:-translate-y-0.5 hover:shadow-sky-200/40" />
                    <button className="rounded-full bg-white/20 p-3 shadow-lg shadow-emerald-100/30 transition hover:-translate-y-0.5 hover:shadow-emerald-200/40" />
                </div>
            </div>

            <p className="text-center text-sm text-slate-500">
                Don&apos;t have an account yet? <a href="#" className="font-semibold text-orange-500">Register for free</a>
            </p>
        </div>
    )
}