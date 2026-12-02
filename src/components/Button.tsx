"use client";

import { DOMAttributes, FC, ReactNode } from "react";

type ButtonProps = {
    onClick: DOMAttributes<HTMLButtonElement>["onClick"];
    children: ReactNode;
};

export const Button: FC<ButtonProps> = ({ onClick, children }: ButtonProps) => {

    return (
        <button
            className="pl-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer"
            onClick={onClick}
        >
            {children}
        </button>
    );
}