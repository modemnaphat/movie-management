import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { ManageLibrary } from "@/components/ManageLibrary";
import { authOptions } from "@/lib/auth";

export default async function ManagePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login?callbackUrl=/manage");
  }

  return <ManageLibrary user={session.user} />;
}
