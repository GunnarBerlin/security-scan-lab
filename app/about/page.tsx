import Link from "next/link";

export default function About() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">About This App</h1>
      <p>
        This is a small Next.js learning project built with the App Router,
        TypeScript and Tailwind CSS. It has a home page and this about page.
      </p>
      <Link href="/" className="underline">
        Back to home
      </Link>
    </main>
  );
}
