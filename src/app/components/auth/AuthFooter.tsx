"use client";

import Link from "next/link";
import { Button } from "../ui/button";

interface AuthFooterProps {
    title: string;
    buttonContent: string;
    routePage: string;
}

export function AuthFooter({
    title,
    buttonContent,
    routePage,
}: AuthFooterProps) {
    return (
        <div className="flex flex-col gap-4">
            <p>{title}</p>
            <Link href={routePage}>
                <Button>{buttonContent}</Button>
            </Link>
        </div>
    );
}
