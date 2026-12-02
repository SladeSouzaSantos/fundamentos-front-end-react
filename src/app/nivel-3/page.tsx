import Link from "next/link";

const approaches = [
  {
    id: "server-side",
    title: "Server-Side",
    description:
      "Explore a execução de operações e o processamento de dados no servidor.",
    label: "Processamento remoto",
    href: "/nivel-3/server-side/",
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-500/10",
    border: "hover:border-blue-500/50",
    layout: "",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="8" rx="2" />
        <rect x="3" y="13" width="18" height="8" rx="2" />
        <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
      </>
    ),
  },
  {
    id: "client-side",
    title: "Client-Side",
    description:
      "Explore a execução de operações diretamente no navegador do usuário.",
    label: "Processamento local",
    href: "/nivel-3/client-side/",
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-500/10",
    border: "hover:border-emerald-500/50",
    layout: "",
    icon: (
      <>
        <rect x="2" y="3" width="20" height="15" rx="2" />
        <path d="M12 18v4M8 22h8" />
        <path d="m8 8-3 3 3 3M16 8l3 3-3 3M13 7l-2 8" />
      </>
    ),
  },
  {
    id: "community-libraries",
    title: "Community Libraries",
    description:
      "Explore bibliotecas da comunidade para data fetching, cache, revalidação e gerenciamento de dados assíncronos.",
    label: "SWR",
    href: "/nivel-3/community-libraries/",
    color: "text-violet-600 dark:text-violet-400",
    background: "bg-violet-500/10",
    border: "hover:border-violet-500/50",
    layout: "sm:col-span-2",
    icon: (
      <>
        <path d="M4 6v14M9 6v14M14 6v14" />
        <path d="m19 6 3 14" />
        <path d="M2 20h20" />
      </>
    ),
  },
];

export default function Nivel3() {
  return (
    <div className="relative flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-zinc-50 px-6 py-16 font-sans dark:bg-zinc-950">

      {/* Iluminação do fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"
      />

      <main className="relative w-full max-w-2xl">

        {/* Voltar ao menu principal */}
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
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-600 dark:text-amber-400">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Nível 03
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Estratégias de dados
            <span className="text-amber-500">.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Explore diferentes abordagens de processamento,
            consumo e gerenciamento de dados no React e Next.js.
          </p>
        </header>

        {/* Menu de navegação */}
        <nav aria-label="Estratégias de processamento e gerenciamento de dados">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {approaches.map((approach) => (
              <li
                key={approach.id}
                className={approach.layout}
              >
                <Link
                  href={approach.href}
                  className={`
                    group relative flex h-full flex-col
                    rounded-2xl border border-zinc-200
                    bg-white p-6 shadow-sm
                    transition-all duration-300
                    hover:-translate-y-1 hover:shadow-lg
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-amber-500
                    motion-reduce:transform-none
                    motion-reduce:transition-none
                    dark:border-zinc-800
                    dark:bg-zinc-900
                    dark:hover:bg-zinc-800
                    ${approach.border}
                  `}
                >

                  {/* Ícones */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`
                        flex h-14 w-14 items-center
                        justify-center rounded-xl
                        ${approach.background}
                        ${approach.color}
                      `}
                    >
                      <svg
                        aria-hidden="true"
                        className="h-7 w-7"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {approach.icon}
                      </svg>
                    </span>

                    <svg
                      aria-hidden="true"
                      className="
                        h-5 w-5 text-zinc-400
                        transition-transform duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                        motion-reduce:transform-none
                      "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </div>

                  {/* Conteúdo */}
                  <h2 className="mt-6 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {approach.title}
                  </h2>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {approach.description}
                  </p>

                  {/* Categoria */}
                  <div className="mt-5">
                    <span
                      className={`
                        inline-flex rounded-md px-2.5
                        py-1.5 text-xs font-medium
                        ${approach.background}
                        ${approach.color}
                      `}
                    >
                      {approach.label}
                    </span>
                  </div>

                </Link>
              </li>
            ))}

          </ul>
        </nav>

        {/* Rodapé */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 pt-5 text-xs text-zinc-500 dark:border-zinc-800">
          <span>Ambiente de estudos / Nível 3</span>
          <span>
            {String(approaches.length).padStart(2, "0")} abordagens
          </span>
        </footer>

      </main>
    </div>
  );
}