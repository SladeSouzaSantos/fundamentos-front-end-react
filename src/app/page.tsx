
import Link from "next/link";

const levels = [
  {
    id: "00",
    title: "Nível 0",
    description: "Primeiros passos",
    href: "/nivel-0/",
    color: "text-blue-500 dark:text-blue-400",
    background: "bg-blue-500/10",
    border: "hover:border-blue-500/50",
  },
  {
    id: "01",
    title: "Nível 1",
    description: "Fundamentos",
    href: "/nivel-1/",
    color: "text-emerald-500 dark:text-emerald-400",
    background: "bg-emerald-500/10",
    border: "hover:border-emerald-500/50",
  },
  {
    id: "02",
    title: "Nível 2",
    description: "Desenvolvimento",
    href: "/nivel-2/",
    color: "text-violet-500 dark:text-violet-400",
    background: "bg-violet-500/10",
    border: "hover:border-violet-500/50",
  },
  {
    id: "03",
    title: "Nível 3",
    description: "Conteúdo avançado",
    href: "/nivel-3/",
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-500/10",
    border: "hover:border-amber-500/50",
  },
  {
    id: "04",
    title: "Nível 4",
    description: "Autenticação e autorização",
    href: "/nivel-4/",
    color: "text-rose-600 dark:text-rose-400",
    background: "bg-rose-500/10",
    border: "hover:border-rose-500/50",
  },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-zinc-50 px-6 py-16 font-sans dark:bg-zinc-950">

      {/* Iluminação do fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[120px]"
      />

      <main className="relative w-full max-w-2xl">

        {/* Cabeçalho */}
        <header className="mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            Ambiente de estudos
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Explore os níveis
            <span className="text-violet-500">.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Selecione um nível abaixo para acessar seu
            conteúdo e continuar sua jornada.
          </p>
        </header>

        {/* Menu de navegação */}
        <nav aria-label="Níveis de aprendizagem">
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
                    focus-visible:outline-violet-500
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                    dark:border-zinc-800 dark:bg-zinc-900
                    dark:hover:bg-zinc-800
                    ${level.border}
                  `}
                >
                  <div className="flex items-center justify-between">

                    {/* Numeração do nível */}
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
                      className="h-5 w-5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet-500 motion-reduce:transform-none"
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
          <span>Escolha seu próximo passo.</span>
          <span>{levels.length} níveis disponíveis</span>
        </footer>

      </main>
    </div>
  );
}