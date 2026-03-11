import type { Todo } from "../types";

export function searchTodos(tasks: Todo[], search: string) {
    if (search === "") {
        return tasks;
    }
    return tasks.filter((item) =>
        item.title.trim().toLowerCase().includes(search.trim().toLowerCase()),
    );
}
