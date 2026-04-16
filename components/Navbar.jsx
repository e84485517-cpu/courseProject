export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 wave-bg">
      <h1 className="text-3xl font-bold glow-text">
        КинотеатрЭльнур
      </h1>

      <div className="space-x-5">
        <a href="/" className="hover:text-red-500">Главная</a>
        <a href="/movies" className="hover:text-red-500">Фильмы</a>
      </div>
    </nav>
  );
}
<div className="flex gap-1">
  {[...Array(20)].map((_, i) => (
    <div key={i} className="lamp"></div>
  ))}
</div>