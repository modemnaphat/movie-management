import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { MovieDashboard } from "@/components/MovieDashboard";
import { authOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return <MovieDashboard user={session.user} />;
}
