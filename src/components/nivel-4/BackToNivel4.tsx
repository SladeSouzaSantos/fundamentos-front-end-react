"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BackToNivel4() {
  const pathname = usePathname();

  if (!pathname || pathname.replace(/\/+$/, "") === "/nivel-4") {
    return null;
  }

  return (
    <nav aria-label="Navegação do Nível 4" className="w-full max-w-2xl">
      <Link
        href="/nivel-4/"
        className="group inline-flex items-center gap-2 rounded-md text-sm text-zinc-500 transition-colors hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500 dark:text-zinc-400 dark:hover:text-rose-400"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 19-7-7 7-7M5 12h14" />
        </svg>
        Voltar ao Nível 4
      </Link>
    </nav>
  );
}
