import { Button } from "../ui/button";
import { CardFooter } from "../ui/card";
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { AuthFormProps } from "./AuthForm";

interface AuthFormRegisterProps extends AuthFormProps {}

export function AuthFormRegister({ ...props }: AuthFormRegisterProps) {
    return (
        <form
            onSubmit={props.form.handleSubmit(props.onSubmit)}
            className="w-full flex flex-col gap-6"
        >
            <FormField
                control={props.form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nome</FormLabel>
                        <FormControl>
                            <Input placeholder="Seu nome completo" {...field} />
                        </FormControl>
                    </FormItem>
                )}
            />
            <FormField
                control={props.form.control}
                name="telephone_number"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Telefone</FormLabel>
                        <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} />
                        </FormControl>
                    </FormItem>
                )}
            />

            <FormField
                control={props.form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input placeholder="Digite o e-mail" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={props.form.control}
                name="password"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Senha</FormLabel>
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
            <FormField
                control={props.form.control}
                name="confirm"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Confirmar Senha</FormLabel>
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
                >
                    Cadastrar
                </Button>
            </CardFooter>
        </form>
    );
}
