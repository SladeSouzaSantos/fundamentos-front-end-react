"use client";

import { ContadorContext } from "@/context/ContadorContext";
import { useContext } from "react";
import { Button } from "./Button";

export const ContadorGlobal = () => {
    const { count, setCount } = useContext(ContadorContext);

    return <div className="grid gap-y-4">
                <h2 className="text-2xl">Contador Global (Apenas dentro do Nível 2)</h2>
                <p>Valor: {count}</p>
                <div className="flex items-center gap-x-2">                
                    <Button onClick={() => setCount((prevCount) => (prevCount ?? 0) + 1)}>
                        Incrementar
                    </Button>
                    <Button onClick={() => setCount((prevCount) => prevCount == 0 ? 0 : (prevCount ?? 0) - 1)}>
                        Decrementar
                    </Button>
                </div>
            </div>;
};