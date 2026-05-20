import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/LoginForm";
import { authOptions } from "@/lib/auth";

type LoginPageProps = {
  searchParams: Promise<{
    callbackUrl?: string;
    error?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/");
  }

  const params = await searchParams;

  return (
    <LoginForm
      callbackUrl={params.callbackUrl ?? "/"}
      authError={params.error ? "Please sign in to continue." : undefined}
    />
  );
}
