"use client";

import { Auth } from "@/app/components/auth";
import { Form } from "@/app/components/ui/form";
import { authSchemaRegister } from "@/app/utils/schema/authSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { AuthLayout } from "./layout";

const RegisterPage = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const form = useForm<z.infer<typeof authSchemaRegister>>({
        resolver: zodResolver(authSchemaRegister),
        defaultValues: {
            profileImage: "",
            name: "",
            telephone_number: "",
            email: "",
            password: "",
            confirm: "",
        },
        mode: "onBlur",
    });

    async function onSubmit(data: z.infer<typeof authSchemaRegister>) {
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

export default RegisterPage;
