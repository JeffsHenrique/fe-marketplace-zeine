import type { Metadata } from "next";
import { DM_Sans, Poppins } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
    variable: "--font-dm-sans",
    subsets: ["latin"],
    weight: "400",
});

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: "400",
});

export const metadata: Metadata = {
    title: "Marketplace Zeine",
    description:
        "Projeto FullStack para o desenvolvimento de Marketplace Zeine, com Next.js.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${dmSans.variable} ${poppins.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
