import { AuthProvider } from "@/context/AuthContext";

import BackToNivel4 from "@/components/nivel-4/BackToNivel4";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
        <BackToNivel4 />
        <div className="flex w-full items-center justify-center">
          {children}
        </div>
      </div>
    </AuthProvider>
  );
}
