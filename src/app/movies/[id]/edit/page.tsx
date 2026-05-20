import { getServerSession } from "next-auth";
import { notFound, redirect } from "next/navigation";

import { MovieFormPage } from "@/components/MovieFormPage";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { MovieSnapshot } from "@/stores/movieStore";

type EditMoviePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMoviePage({ params }: EditMoviePageProps) {
  const session = await getServerSession(authOptions);
  const { id } = await params;

  if (!session) {
    redirect(`/login?callbackUrl=/movies/${id}/edit`);
  }

  const movie = await prisma.movie.findUnique({ where: { id } });

  if (!movie) {
    notFound();
  }

  const initialMovie: MovieSnapshot = {
    id: movie.id,
    title: movie.title,
    yearReleased: movie.yearReleased,
    rating: movie.rating as MovieSnapshot["rating"],
    imageUrl: movie.imageUrl,
    createdAt: movie.createdAt.toISOString(),
    updatedAt: movie.updatedAt.toISOString(),
  };

  return (
    <MovieFormPage
      user={session.user}
      movieId={id}
      initialMovie={initialMovie}
    />
  );
}
