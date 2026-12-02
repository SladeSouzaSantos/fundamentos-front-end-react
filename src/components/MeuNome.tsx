"use client";

import { FC } from "react";

type MeuNomeProps = {
  name: string;
  age: number;
  birthDate: Date;
};

export const MeuNome: FC<MeuNomeProps> = ({ name, age, birthDate }) => (
  <>
    <h2>Meu nome é {name}, tenho {age} anos. Nasci em {birthDate.toLocaleDateString('pt-BR')}</h2>
  </>
);
