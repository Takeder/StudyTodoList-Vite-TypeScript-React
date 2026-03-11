import cn from "classnames";
import style from "./style.module.css";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    children: ReactNode;
}

export const Button = ({
    onClick,
    children,
    variant = "primary", // primary, outline, ghost
    className,
    type = "button",
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={cn(style.btn, style[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};
