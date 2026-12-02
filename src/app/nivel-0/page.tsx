import Link from "next/link";

const Page = () => {

  return (
    <>
      <Link className="text-blue-500 hover:underline" href="/">Voltar</Link>
      <Link className="text-blue-500 hover:underline" href="/nivel-0/pedro">Página de Pedro</Link>
    </>
  );
};

export default Page;
