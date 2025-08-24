import { Auth } from "../../components/auth";

export function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between w-full min-h-screen">
            <Auth.Root>{children}</Auth.Root>
        </div>
    );
}
