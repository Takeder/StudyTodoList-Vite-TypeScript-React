import { useState } from "react";

import { TodoList } from "./components/List";

import Modal from "./components/Modal";
import { Button } from "../Button";

import style from "./style.module.css";
import { useTheme } from "../../themeProvider";

import { changeFilter, searchTodos } from "./utils";
import { useTasks } from "./hooks/useTasks";
import type { Filter } from "./types";

function Todos() {
    const [search, setSearch] = useState("");

    const [filter, setFilter] = useState<Filter>("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editTaskId, setEditTaskId] = useState<string | null>(null);
    const [editTaskValue, setEditTaskValue] = useState("");
    const { theme, toggleTheme } = useTheme();

    const { tasks, isLoading, setTasks } = useTasks();

    const editHandler = (id: string) => {
        if (editTaskId === id) {
            // Если нажали "сохранить" на том же ID
            if (editTaskValue.trim()) {
                setTasks((prev) =>
                    prev.map((t) =>
                        t.id === id ? { ...t, title: editTaskValue } : t,
                    ),
                );
            }
            setEditTaskId(null);
            setEditTaskValue("");
        } else {
            // Вход в режим редактирования
            const taskToEdit = tasks.find((t) => t.id === id);
            setEditTaskId(id);
            setEditTaskValue(taskToEdit?.title ?? "");
        }
    };

    const deleTask = (id: string) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const changeStatus = (taskId: string) => {
        const updateTasks = tasks.map((item) => {
            if (item.id === taskId) {
                return {
                    ...item,
                    status: !item.status,
                };
            }
            return item;
        });
        setTasks(updateTasks);
    };

    const changeFilterHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilter(e.target.value as Filter);
    };

    const tasksData = searchTodos(changeFilter(filter, tasks), search);

    // Функция срабатывает при нажатии APPLY в модальном окне
    const handleAddTask = (text: string) => {
        if (text.trim()) {
            setTasks([
                ...tasks,
                { id: Date.now().toString(), title: text, status: false },
            ]); // Добавляем новую заметку в список
        }
        setIsModalOpen(false); // Закрываем окно
    };

    const editTaskHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditTaskValue(e.target.value);
    };

    return (
        <div className={style.todoApp}>
            <h1 className={style.title}>TODO LIST</h1>
            <div className={style.searchContainer}>
                <input
                    type="text"
                    className={style.searchInput}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Поиск заметки..."
                />
                <select
                    className={style.filterSelect}
                    value={filter}
                    onChange={changeFilterHandler}
                >
                    <option value="all">Все</option>
                    <option value="done">Выполненные</option>
                    <option value="active">Невыполненные</option>
                </select>
                <Button
                    variant="primary"
                    className={style.modeToggle}
                    onClick={toggleTheme}
                >
                    {theme === "light" ? "🌙" : "☀️"}
                </Button>
            </div>
            {isLoading ? (
                <p>Загрузка</p>
            ) : (
                <TodoList
                    items={tasksData}
                    changeStatus={changeStatus}
                    editTaskValue={editTaskValue}
                    editTaskHandler={editTaskHandler}
                    clickEditHandler={editHandler}
                    deleteTask={deleTask}
                    editTaskId={editTaskId}
                />
            )}

            <Button
                variant="primary"
                className={style.floatingAddBtn}
                onClick={() => setIsModalOpen(true)}
            >
                +
            </Button>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onApply={handleAddTask}
            />
        </div>
    );
}

export default Todos;
