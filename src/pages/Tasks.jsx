import TaskManager from "../components/TaskManager";
import Button from "../components/Button";
import { useTheme } from "../context/ThemeContext";

export default function Tasks() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
  onClick={toggleTheme}
  className="transition-colors duration-300 hover:scale-105"
>
  Switch to {theme === "light" ? "Dark" : "Light"} mode
</Button>
      </div>
      <TaskManager />
    </div>
  );
}