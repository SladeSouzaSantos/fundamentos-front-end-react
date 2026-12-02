"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";

export const Contador = () => {

    const [count, setCount] = useState(0);
    const [coisa, setCoisa] = useState("");

    useEffect(() => {
        console.log("O valor do contador mudou:", count);
    }, [count]);

    useEffect(() => {
        console.log("O valor da coisa mudou:", coisa);
    }, [coisa]);

    return (
        <div className="grid gap-y-4">
            <h2 className="text-2xl">Contador</h2>
            <p>Valor: {count}</p>
            <div className="flex items-center gap-x-2">                
                <Button onClick={() => setCount((prevCount) => prevCount + 1)}>
                    Incrementar
                </Button>
                <Button onClick={() => setCount((prevCount) => prevCount == 0 ? 0 : prevCount - 1)}>
                    Decrementar
                </Button>
            </div>
            <div className="flex items-center gap-x-2">                
                <input
                    className="border border-gray-300 rounded px-4 py-2"
                    type="text"
                    value={coisa}
                    onChange={(e) => setCoisa(e.target.value)}
                />
                <Button onClick={() => setCoisa("")}>
                    Limpar
                </Button>
            </div>
        </div>
    );
}