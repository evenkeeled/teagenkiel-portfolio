import Link from "next/link";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-black/80 px-6 backdrop-blur-sm md:px-12">
      <nav className="mx-auto flex max-w-6xl items-center justify-between py-5 text-sm tracking-tight">
        <Link href="/" className="font-bold">
          Teagen Kiel
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-muted">
            Work
          </Link>
          <Link href="/blog" className="hover:text-muted">
            Blog
          </Link>
        </div>
      </nav>
    </header>
  );
}
