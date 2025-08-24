import { Button } from "@/app/components/ui/button";
import { CardFooter } from "@/app/components/ui/card";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/app/components/ui/form";
import { Input } from "@/app/components/ui/input";
import { AuthFormProps } from "./AuthForm";

interface AuthFormLoginProps extends AuthFormProps {}

export function AuthFormLogin({ ...props }: AuthFormLoginProps) {
    return (
        <form
            onSubmit={props.form.handleSubmit(props.onSubmit)}
            className="w-full flex flex-col gap-6 min-h-[48vh] justify-between"
        >
            <FormField
                control={props.form.control}
                name="email"
                render={({ field }) => (
                    <FormItem className="flex flex-col gap-4">
                        <FormLabel className="text-xl text-zinc-700">
                            E-mail
                        </FormLabel>
                        <FormControl>
                            <Input
                                className="border-none"
                                placeholder="Digite o e-mail"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={props.form.control}
                name="password"
                render={({ field }) => (
                    <FormItem className="flex flex-col gap-4">
                        <FormLabel className="text-xl text-zinc-700">
                            Senha
                        </FormLabel>
                        <FormControl>
                            <Input
                                type="password"
                                placeholder="Digite a sua senha"
                                autoComplete="off"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <CardFooter className="flex-col gap-2">
                <Button
                    onClick={props.form.handleSubmit(props.onSubmit)}
                    disabled={props.loading}
                    className="w-full"
                >
                    Entrar
                </Button>
            </CardFooter>
        </form>
    );
}
