import { Link } from "react-router";

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 px-4">
      <Link to="/" className="font-semibold">
        ChillWithMovies
      </Link>
    </header>
  );
}
