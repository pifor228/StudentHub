import { useState } from "react"

type Task = {
    id: number;
    title: string;
    completed: boolean;
};


function Todo() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [input, setInput] = useState("");

    function addTask() {
        if (input.trim() === "") return;

        const newTask: Task = {
            id: Date.now(),
            title: input,
            completed: false
        };

        setTasks([...tasks, newTask]);
        setInput("");
    }

    function deleateTask(id: number) {
        setTasks(tasks.filter((task) => task.id !== id));
    }

    function compleateTask(id: number) {
        setTasks(
            tasks.map((task) => 
                task.id === id
                    ? { ...task, completed: !task.completed}
                    : task
            )
        );
    }
    const remaining = tasks.filter((task) => !task.completed).length;

    function deleteallTask(){
        setTasks([]);
    }

  return (
    <div className="todo card">
        <h2>Мои задачи</h2>

        <div className="todo-input">
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Введите задачу..." 
            />
            
            <button onClick={addTask}>Добавить</button>
        </div>

        <div>
            {tasks.map((task) => (
                <div className="task" key={task.id}>
                    <span
                        onClick={() => compleateTask(task.id)}
                        style={{
                            textDecoration: task.completed
                            ? 'line-through'
                            : 'none',
                        }}   
                    > 
                        {task.title}
                    </span>

                    <button onClick={()=> deleateTask(task.id)}>
                        Удалить
                    </button>
                </div>
            ))}
        </div>
        <button onClick = {deleteallTask}>Удалить всё</button>
        <p>Задач пока нет: {remaining}</p>
    </div>
  )
}

export default Todo