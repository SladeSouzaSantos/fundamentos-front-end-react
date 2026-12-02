"use client";

import Link from "next/link";

import { useAuth } from "@/context/AuthContext";

const loginCard = {
  id: "01",
  title: "Login",
  description: "Autenticação de usuários e estabelecimento da sessão.",
  href: "/nivel-4/login/",
  color: "text-blue-600 dark:text-blue-400",
  background: "bg-blue-500/10",
  border: "hover:border-blue-500/50",
};

const dashboardCard = {
  id: "01",
  title: "Dashboard",
  description: "Área do usuário autenticado, visualização da role e logout.",
  href: "/nivel-4/dashboard/",
  color: "text-emerald-600 dark:text-emerald-400",
  background: "bg-emerald-500/10",
  border: "hover:border-emerald-500/50",
};

const examples = [
  {
    id: "02",
    title: "Test Client-Side",
    description: "Consumo de uma API protegida pelo navegador com token JWT.",
    href: "/nivel-4/test-client/",
    color: "text-violet-600 dark:text-violet-400",
    background: "bg-violet-500/10",
    border: "hover:border-violet-500/50",
  },
  {
    id: "03",
    title: "Test Server-Side",
    description: "Consumo de uma API protegida no servidor com token obtido do cookie.",
    href: "/nivel-4/test-server/",
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
    border: "hover:border-amber-500/50",
  },
  {
    id: "04",
    title: "Unauthorized",
    description: "Demonstração de mensagens de acesso negado e ausência de autenticação.",
    href: "/nivel-4/unauthorized/",
    color: "text-rose-600 dark:text-rose-400",
    background: "bg-rose-500/10",
    border: "hover:border-rose-500/50",
  },
];

export default function Nivel4() {
  const { user } = useAuth();

  const levels = [user ? dashboardCard : loginCard, ...examples];

  return (
    <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden bg-zinc-50 px-4 py-10 font-sans dark:bg-zinc-950">

      {/* Iluminação do fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-rose-500/10 blur-[120px]"
      />

      <main className="relative w-full max-w-2xl">

        <Link
          href="/"
          className="group mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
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
          Voltar ao menu principal
        </Link>

        {/* Cabeçalho */}
        <header className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/10 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-rose-600 dark:text-rose-400">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            Nível 04
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Autenticação &amp; autorização
            <span className="text-rose-500">.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Explore autenticação, autorização, JWT e acesso a APIs protegidas
            no Client-Side e no Server-Side.
          </p>
        </header>

        {/* Menu de navegação */}
        <nav aria-label="Exemplos de autenticação e autorização">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {levels.map((level) => (
              <li
                key={level.id}
                className={
                  levels.length % 2 !== 0 && level.id === levels[levels.length - 1].id
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <Link
                  href={level.href}
                  className={`
                    group relative block h-full rounded-2xl
                    border border-zinc-200 bg-white p-6
                    shadow-sm transition-all duration-300
                    hover:-translate-y-1 hover:shadow-lg
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-rose-500
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                    dark:border-zinc-800 dark:bg-zinc-900
                    dark:hover:bg-zinc-800
                    ${level.border}
                  `}
                >
                  <div className="flex items-center justify-between">

                    {/* Numeração do exemplo */}
                    <span
                      aria-hidden="true"
                      className={`
                        flex h-12 w-12 items-center
                        justify-center rounded-xl
                        text-xl font-bold
                        ${level.background}
                        ${level.color}
                      `}
                    >
                      {level.id}
                    </span>

                    {/* Ícone de navegação */}
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-rose-500 motion-reduce:transform-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </div>

                  <h2 className="mt-6 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {level.title}
                  </h2>

                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {level.description}
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        {/* Rodapé */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 dark:border-zinc-800">
          <span>Ambiente de estudos / Nível 4</span>
          <span>{levels.length} exemplos disponíveis</span>
        </footer>

      </main>
    </div>
  );
}