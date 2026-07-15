'use client';

import { useState, useEffect } from "react";
import { Eye, EyeClosed } from "lucide-react";
import Link from "next/link";

type FormFieldProps = {
    type: string;
    label: string;
    className?: string;
    placeholder: string;
    fieldName: string;
}

export default function FormFields({
    type,
    label,
    className,
    placeholder,
    fieldName
}: FormFieldProps) {

    const [showPass, setShowPass] = useState<boolean>(false);

    const clickTocShowPassword = () => {
        if (showPass) {
            setShowPass(false);
            return;
        }
        setShowPass(true);
    }

    return (
        <div className="space-y-2">
            <div className="">
                <label htmlFor={fieldName}>
                    {label}
                </label>
            </div>
            <div className={`${type === "password" ? "" : ""} relative`}>
                {/* {type === "password" && (
                    <span className="absolute right-2 top-1/2 block -translate-y-1/2">
                        {showPass ? (
                            <Eye onClick={clickTocShowPassword} width={15} height={15} color="#BFBFBF" />
                        ) : (
                            <EyeClosed onClick={clickTocShowPassword} width={15} height={15} color="#BFBFBF" />
                        )}
                    </span>
                )} */}
                <input 
                    type={type}
                    className={`${className} outline-none px-4 py-2 bg-[#ffffff] rounded-lg w-full`}
                    name={fieldName}
                    placeholder={placeholder}
                    autoComplete="off"
                />
            </div>
            {type === 'password' && (
                <Link href="/" className="text-[#AE4700] text-sm ml-auto block text-right w-full">
                    Forgot Password?
                </Link>
            )}
        </div>
    )

}