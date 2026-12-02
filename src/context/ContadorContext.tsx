"use client";

import { createContext, Dispatch, ReactNode, SetStateAction, useEffect, useState } from 'react';

type ContadorType = number | null;

type ContadorContextType = {
    count: ContadorType;
    setCount: Dispatch<SetStateAction<ContadorType>>;
};

export const ContadorContext = createContext<ContadorContextType>(
    {
        count: 0,
        setCount: () => {}
    }
);

export default function ContadorProvider({ 
    children
}: { 
    children: ReactNode 
}) {
    const [count, setCount] = useState<ContadorType>(null);

    useEffect(() => {
        const contadorSessionStorage = sessionStorage.getItem('contador') ?? 0;
        if (contadorSessionStorage !== null) {
            setCount(parseInt(contadorSessionStorage.toString()));
        }
    }, []);

    useEffect(() => {
        if (count !== null) {
            sessionStorage.setItem('contador', count.toString());
        }
    }, [count]);

    return (
        <ContadorContext.Provider value={{ count, setCount }}>
            {children}
        </ContadorContext.Provider>
    );
}