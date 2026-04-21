import { movies } from "@/data/movies";
import { notFound } from "next/navigation";
import MovieClient from "./MovieClient";

export default async function MoviePage({ params }: any) {
  const { id } = await params;

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) return notFound();

  return <MovieClient movie={movie} />;
}