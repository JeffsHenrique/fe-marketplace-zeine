import background from "@/app/assets/Background.png";
import logo from "@/app/assets/Logo.svg";
import Image from "next/image";

interface AuthBackgroundProps {
    hello?: string;
}

export function AuthBackground({ hello }: AuthBackgroundProps) {
    return (
        <div className="p-4 flex flex-col">
            <Image src={logo} alt="logo-image" />
            <Image src={background} alt="background-image" height={768} />
        </div>
    );
}
