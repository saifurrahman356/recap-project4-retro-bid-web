import Link from "next/link";

import { Gavel } from "lucide-react";
import LoginForm from "@/components/login/LoginForm";

export default function LoginPage() {
  return (
    <main className="container mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10">
          <Gavel className="size-7 text-primary" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight">Welcome back!</h1>

        <p className="mt-2 text-muted-foreground">
          Sign in to continue exploring RetroBid.
        </p>
      </div>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Do not have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </main>
  );
}
