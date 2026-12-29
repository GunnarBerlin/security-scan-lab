import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="flex gap-4 p-4">
      <Link href="/" className="underline">
        Home
      </Link>
      <Link href="/about" className="underline">
        About
      </Link>
    </nav>
  );
}
