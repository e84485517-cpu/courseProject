import { movies } from "@/data/movies";

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <main style={{ color: "white", background: "black", minHeight: "100vh", padding: "40px" }}>
        Фильм не найден haha
      </main>
    );
  }

  return (
    <main style={{ background: "black", color: "white", minHeight: "100vh", padding: "40px" }}>

      <div style={{ display: "flex", gap: "40px" }}>

        <img
          src={movie.poster}
          style={{
            width: "220px",
            borderRadius: "10px",
          }}
        />

        <div>

          <h1>{movie.title}</h1>

          <p>
            {movie.genre} ⭐ {movie.rating}
          </p>

          <iframe
            width="560"
            height="315"
            src={movie.trailer}
            title="Trailer"
            frameBorder="0"
            allowFullScreen
            style={{ marginTop: "20px" }}
          />

        </div>

      </div>

    </main>
  );
}