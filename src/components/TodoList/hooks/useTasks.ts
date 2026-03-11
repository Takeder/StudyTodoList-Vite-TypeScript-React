import { useState, useEffect } from "react";
import { getTodos } from "../api/getTodos";
import { type Todo } from "../types";

export const useTasks = () => {
    const [tasks, setTasks] = useState<Todo[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        (async () => {
            setIsLoading(true);
            const result = await getTodos();
            setTasks(result);
            setIsLoading(false);
        })();
    }, []);
    return {
        tasks,
        isLoading,
        setTasks,
    };
};
