"use client";

import { ContadorContext } from "@/context/ContadorContext";
import { useContext } from "react";

export const ValorContadorGlobal = () => {
    const { count } = useContext(ContadorContext);

    return <div className="grid gap-y-4">
                <p>Valor do Contador Global: {count}</p>
            </div>;
};