"use client";

import { usePathname } from "next/navigation";
import { UseFormReturn } from "react-hook-form";
import z from "zod";
import { Auth } from ".";

export interface AuthFormProps {
    // biome-ignore lint/suspicious/noExplicitAny: <>
    onSubmit: (data: z.infer<any>) => void;
    // biome-ignore lint/suspicious/noExplicitAny: <>
    form: UseFormReturn<z.infer<any>>;
    loading: boolean;
}

export function AuthForm({ onSubmit, form, loading, ...props }: AuthFormProps) {
    const pathname = usePathname();

    return (
        <>
            {pathname === "/login" && (
                <Auth.FormLogin
                    form={form}
                    onSubmit={onSubmit}
                    loading={loading}
                />
            )}

            {pathname === "/register" && (
                <Auth.FormRegister
                    form={form}
                    onSubmit={onSubmit}
                    loading={loading}
                />
            )}
        </>
    );
}
