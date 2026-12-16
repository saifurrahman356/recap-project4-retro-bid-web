"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/services/registrationService";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type RegisterFormValues = {
  username: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>();

  const password = useWatch({
    control: control,
    name: "password",
  });

  async function onSubmit(data: RegisterFormValues) {
    setServerError(null);

    try {
      const result = await registerUser({
        username: data.username,
        password: data.password,
      });

      if (!result.success) {
        setServerError(
          result.message ?? "Registration failed. Please try again.",
        );
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setServerError("Unable to connect to RetroBid. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          {...register("username", {
            required: "Username is required.",
            minLength: {
              value: 3,
              message: "Username must contain at least 3 characters.",
            },
            maxLength: {
              value: 40,
              message: "Username cannot exceed 40 characters.",
            },
          })}
          placeholder="Choose a username"
          autoComplete="username"
          className="w-full"
        />
        {errors.username && (
          <p className="text-sm text-destructive">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          {...register("password", {
            required: "Password is required.",
            minLength: {
              value: 15,
              message: "Password must contain at least 15 characters.",
            },
          })}
          placeholder="At least 15 characters"
          autoComplete="new-password"
          className="w-full"
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword", {
            required: "Please confirm your password.",
            validate: (value) =>
              value === password || "Passwords do not match.",
          })}
          placeholder="Confirm your password"
          autoComplete="new-password"
          className="w-full"
        />
        {errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50"
      >
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
