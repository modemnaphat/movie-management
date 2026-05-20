import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatZodError, moviePayloadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const movies = await prisma.movie.findMany({
    orderBy: [{ updatedAt: "desc" }, { title: "asc" }],
  });

  return NextResponse.json({ movies });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = moviePayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json(
      { error: formatZodError(payload.error) },
      { status: 400 },
    );
  }

  const movie = await prisma.movie.create({ data: payload.data });

  return NextResponse.json({ movie }, { status: 201 });
}
