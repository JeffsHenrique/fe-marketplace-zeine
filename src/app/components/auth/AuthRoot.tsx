"use client";

import { Card, CardContent, CardFooter } from "@/app/components/ui/card";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Auth } from ".";

export function AuthRoot({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="p-4 flex justify-between w-full">
            <Auth.Background hello="hello" />

            <Card className="max-w-2xl md:size-1/2 justify-between my-2 min-h-[80dvh] overflow-auto">
                {pathname === "/login" && (
                    <Auth.Header
                        title="Acesse sua conta"
                        description="Informe seu e-mail e senha para entrar"
                        shouldGoSignup
                    />
                )}

                {pathname === "/register" && (
                    <Auth.Header
                        title="Crie sua conta"
                        description="Informe os seus dados pessoais e de acesso"
                        shouldGoSignup
                    />
                )}

                <CardContent>{children}</CardContent>

                <CardFooter className="p-2 flex-col gap-2 text-xs">
                    {pathname === "/login" && (
                        <Auth.Footer
                            title="Ainda não tem uma conta?"
                            buttonContent="Cadastrar"
                            routePage="/register"
                        />
                    )}
                    {pathname === "/register" && (
                        <Auth.Footer
                            title="Já tem uma conta?"
                            buttonContent="Acessar"
                            routePage="/login"
                        />
                    )}
                    ©️ ASSINATURA - Todos os direitos reservados
                </CardFooter>
            </Card>
        </div>
    );
}
