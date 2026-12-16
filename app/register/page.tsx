import RegisterForm from "@/components/register/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="container mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4">
      <h1 className="mb-2 text-3xl font-bold">Create your account</h1>
      <p className="mb-8 text-muted-foreground">
        Join RetroBid and start bidding on retro treasures.
      </p>
      <RegisterForm />
    </main>
  );
}
