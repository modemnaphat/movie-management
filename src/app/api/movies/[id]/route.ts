import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { canDeleteMovie } from "@/lib/roles";
import { formatZodError, moviePayloadSchema } from "@/lib/validation";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const movie = await prisma.movie.findUnique({ where: { id } });

  if (!movie) {
    return NextResponse.json({ error: "Movie not found" }, { status: 404 });
  }

  return NextResponse.json({ movie });
}

export async function PUT(request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  const existingMovie = await prisma.movie.findUnique({ where: { id } });

  if (!existingMovie) {
    return NextResponse.json({ error: "Movie not found" }, { status: 404 });
  }

  const movie = await prisma.movie.update({
    where: { id },
    data: payload.data,
  });

  return NextResponse.json({ movie });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canDeleteMovie(session.user.role)) {
    return NextResponse.json(
      { error: "Only managers can delete movies." },
      { status: 403 },
    );
  }

  const { id } = await context.params;
  const existingMovie = await prisma.movie.findUnique({ where: { id } });

  if (!existingMovie) {
    return NextResponse.json({ error: "Movie not found" }, { status: 404 });
  }

  await prisma.movie.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}
