import { createContext, useState, useContext, type ReactNode } from "react";

type Theme = "light" | "dark";

interface Context {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<Context | null>(null);

interface Props {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: Props) => {
    const [theme, setTheme] = useState<Theme>("light");
    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={theme}>{children}</div>
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === null) {
        throw new Error("Error");
    }
    return context;
};
