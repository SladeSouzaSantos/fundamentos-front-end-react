import Link from "next/link";

import { ContadorGlobal } from "@/components/ContadorGlobal";
import { ValorContadorGlobal } from "@/components/ValorContadorGlobal";


const Page = () => {
  return (
    <>
        <Link className="text-blue-500 hover:underline" href="/">Voltar</Link>
        <h1 className="text-4xl font-bold">Página Nível 2</h1>
        <ContadorGlobal />
        <ValorContadorGlobal />
    </>
  );
}

export default Page;