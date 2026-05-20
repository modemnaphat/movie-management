import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { MovieFormPage } from "@/components/MovieFormPage";
import { authOptions } from "@/lib/auth";

export default async function NewMoviePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/movies/new");
  }

  return <MovieFormPage user={session.user} />;
}
