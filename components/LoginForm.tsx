"use client";
import GoBackButton from "./GobackButton";
import {
  CristalCard,
  CristalCardContent,
  CristalCardHeader,
} from "./ui/CristalCard";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { PasswordInput, TextInput } from "./ui/GenericInputs";
import { wait } from "@/lib/mock";
import GenericLoadingSection from "./loadingComponents/GenericLoadingSection";
import { CallToActionButton, GenericButton } from "./ui/GenericButtons";
import { Form } from "./ui/form";
import SvgApple from "./icons/Apple";
import SvgGoogle from "./icons/Google";

// Zod schema for login form validation
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /[A-Za-z0-9!@#$%^&*]/,
      "Password must contain letters, numbers, or special chars"
    ),
});
type LoginInput = z.infer<typeof loginSchema>;

export function LoginForm({ className }: { className?: string }) {
  // TRPC mutation for audit logging
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const {
    handleSubmit,
    control,
    formState: { errors, isLoading },
  } = form;

  const onSubmit = async (data: LoginInput) => {
    await wait();
    console.log(data);
  };

  if (isLoading) {
    return <GenericLoadingSection text="Logging in..." />;
  }

  return (
    <CristalCard className={cn("", className)}>
      <CristalCardHeader className="px-0 py-0">
        <h1 className="text-4xl font-bold text-foreground">Log in</h1>
        <GoBackButton className="relative" />
      </CristalCardHeader>
      <CristalCardContent className="px-2">
        <Form {...form}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >
            <TextInput control={control} name="email" placeholder="Email" />
            <PasswordInput
              control={control}
              name="password"
              placeholder="Password"
            />

            {/* Forgot password */}
            <div className="text-right">
              <a
                href="/forgot-password"
                className="text-blue-500 text-sm hover:underline"
              >
                Forgot Password?
              </a>
            </div>
            <CallToActionButton
              onClick={handleSubmit(onSubmit)}
              buttonClassName="w-full"
              disabled={isLoading}
              label={isLoading ? "Logging in..." : "Login"}
            />
          </form>
        </Form>
        <div className="grid grid-cols-2 gap-4">
          <GenericButton
            onClick={() => {}}
            icon={SvgApple}
            buttonClassName="w-full"
          />
          <GenericButton
            onClick={() => {}}
            buttonClassName="w-full"
            icon={SvgGoogle}
          />
        </div>
      </CristalCardContent>
    </CristalCard>
  );
}
