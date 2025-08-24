import {
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/app/components/ui/card";

interface AuthHeaderProps {
    title: string;
    description: string;
    shouldGoSignup?: boolean;
}

export function AuthHeader({
    title,
    description,
    shouldGoSignup,
}: AuthHeaderProps) {
    return (
        <CardHeader>
            <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
        </CardHeader>
    );
}
