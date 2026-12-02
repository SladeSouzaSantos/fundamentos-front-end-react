import Link from "next/link";

import { Hobbies } from "@/components/Hobbies";
import { Imagem } from "@/components/Imagem";
import { MeuNome } from "@/components/MeuNome";

type PageProps = {
  params: Promise<{
    name: string;
  }>;
}

const Page = async ({params}: PageProps) => {
  const { name } = await params;


  return (
    <>
      <Link className="text-blue-500 hover:underline" href="/nivel-0/">Voltar</Link>
      <MeuNome name={name} age={36} birthDate={new Date(1990, 9, 2)} />
      <Hobbies />
      <div>
        <p>Gosto de:</p>
        <Imagem />
      </div>
    </>
  );
};

export default Page;
