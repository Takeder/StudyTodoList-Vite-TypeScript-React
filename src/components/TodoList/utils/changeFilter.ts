import type { Filter, Todo } from "../types";

export function changeFilter(filter: Filter, tasks: Todo[]) {
    if (filter === "done") {
        return tasks.filter((item) => item.status);
    }
    if (filter === "active") {
        return tasks.filter((item) => !item.status);
    }
    return tasks;
}
