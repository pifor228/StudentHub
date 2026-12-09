import { useState } from "react"

type Task = {
    id: number;
    title: string;
    completed: boolean;
};

type Filter = "all" | "active" | "completed";

function Todo() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [input, setInput] = useState("");
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [filter, setFilter] = useState<Filter>("all");

    function addTask() {
        const title = input.trim();
        if (title === "") return;

        const newTask: Task = {
            id: Date.now(),
            title,
            completed: false
        };

        setTasks((currentTasks) => [...currentTasks, newTask]);
        setInput("");
    }

    function deleteTask(id: number) {
        setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    }

    function toggleTask(id: number) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    function startEditing(task: Task) {
        setEditingTaskId(task.id);
        setInput(task.title);
    }

    function saveTask() {
        const title = input.trim();
        if (title === "" || editingTaskId === null) return;

        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === editingTaskId ? { ...task, title } : task
            )
        );
        setEditingTaskId(null);
        setInput("");
    }

    function cancelEditing() {
        setEditingTaskId(null);
        setInput("");
    }

    function deleteCompletedTasks() {
        setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
    }

    function deleteAllTasks() {
        setTasks([]);
        cancelEditing();
    }

    const completedCount = tasks.filter((task) => task.completed).length;
    const remainingCount = tasks.length - completedCount;
    const visibleTasks = tasks.filter((task) => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    return (
        <div className="todo card">
            <h2>Мои задачи</h2>

            <div className="todo-input">
                <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Введите задачу..."
                />

                {editingTaskId === null ? (
                    <button onClick={addTask}>Добавить</button>
                ) : (
                    <>
                        <button onClick={saveTask} disabled={input.trim() === ""}>
                            Сохранить
                        </button>
                        <button onClick={cancelEditing}>Отмена</button>
                    </>
                )}
            </div>

            <div className="todo-filters" aria-label="Фильтр задач">
                <button onClick={() => setFilter("all")} aria-pressed={filter === "all"}>
                    Все задачи
                </button>
                <button onClick={() => setFilter("active")} aria-pressed={filter === "active"}>
                    Активные
                </button>
                <button onClick={() => setFilter("completed")} aria-pressed={filter === "completed"}>
                    Выполненные
                </button>
            </div>
<div>
                {tasks.length === 0 ? (
                    <p>Задач пока нет</p>
                ) : visibleTasks.length === 0 ? (
                    <p>Нет задач в этой категории</p>
                ) : (
                    visibleTasks.map((task) => (
                        <div className="task" key={task.id}>
                            <span
                                onClick={() => toggleTask(task.id)}
                                style={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                }}
                            >
                                {task.title}
                            </span>

                            <div>
                                <button onClick={() => startEditing(task)}>Редактировать</button>
                                <button onClick={() => deleteTask(task.id)}>Удалить</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <div className="todo-actions">
                <button onClick={deleteCompletedTasks} disabled={completedCount === 0}>
                    Удалить все выполненные
                </button>
                <button onClick={deleteAllTasks} disabled={tasks.length === 0}>
                    Удалить всё
                </button>
            </div>

            <p>Всего задач: {tasks.length}</p>
            <p>Выполнено: {completedCount}</p>
            <p>Осталось: {remainingCount}</p>
        </div>
    );
}

export default Todo