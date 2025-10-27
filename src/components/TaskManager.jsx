import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import Button from "./Button";
import Card from "./Card";

export default function TaskManager() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (!newTask.trim()) return;
    const task = { id: Date.now(), text: newTask.trim(), done: false };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const filteredTasks =
    filter === "active"
      ? tasks.filter((t) => !t.done)
      : filter === "completed"
      ? tasks.filter((t) => t.done)
      : tasks;

  return (
    <Card title="Task Manager">
      <div className="mb-4 flex gap-3">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new task..."
          className="border p-2 flex-grow rounded"
        />
        <Button variant="primary" onClick={addTask}>Add</Button>
      </div>

      <div className="flex gap-2 mb-4">
        <Button onClick={() => setFilter("all")} variant={filter==="all"?"primary":"secondary"}>All</Button>
        <Button onClick={() => setFilter("active")} variant={filter==="active"?"primary":"secondary"}>Active</Button>
        <Button onClick={() => setFilter("completed")} variant={filter==="completed"?"primary":"secondary"}>Completed</Button>
      </div>

      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <li key={task.id} className="flex justify-between p-2 border rounded">
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer ${
                task.done ? "line-through text-gray-400" : ""
              }`}
            >
              {task.text}
            </span>
            <Button variant="danger" onClick={() => deleteTask(task.id)}>Delete</Button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="text-gray-500 text-center mt-4">No tasks yet!</p>
      )}
    </Card>
  );
}