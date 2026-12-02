import Link from "next/link";

import { Contador } from "@/components/Contador";

const Page = () => {
  return (
    <>
        <Link className="text-blue-500 hover:underline" href="/">Voltar</Link>
        <h1 className="text-4xl font-bold">Página Nível 1</h1>
        <Contador />
    </>
  );
}

export default Page;