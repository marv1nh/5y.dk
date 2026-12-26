import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <header className="page-header">
      <h1>Page not found</h1>
      <p>
        There is nothing at this address. Try the <Link href="/writeups">list of writeups</Link>.
      </p>
    </header>
  );
}
