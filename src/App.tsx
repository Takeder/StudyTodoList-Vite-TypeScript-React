import Todos from "./components/TodoList";
import { ThemeProvider } from "./themeProvider";

export const App = () => {
    return (
        <ThemeProvider>
            <Todos />;
        </ThemeProvider>
    );
};
