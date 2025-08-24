"use client";

import { Form } from "@/app/components/ui/form";
import { authSchemaLogin } from "@/app/utils/schema/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { Auth } from "../../components/auth";
import { AuthLayout } from "./layout";

const LoginPage = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const form = useForm<z.infer<typeof authSchemaLogin>>({
        resolver: zodResolver(authSchemaLogin),
        defaultValues: {
            email: "",
            password: "",
        },
        mode: "onBlur",
    });

    async function onSubmit(data: z.infer<typeof authSchemaLogin>) {
        try {
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <AuthLayout>
            <Form {...form}>
                <Auth.Form
                    onSubmit={onSubmit}
                    form={form}
                    loading={isLoading}
                />
            </Form>
        </AuthLayout>
    );
};

export default LoginPage;
