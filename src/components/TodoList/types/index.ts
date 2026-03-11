export interface Todo {
    id: string;
    title: string;
    status: boolean;
}

export type Filter = "all" | "done" | "active";
