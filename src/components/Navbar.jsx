import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-100 dark:bg-gray-900 p-4 flex justify-between items-center">
      <span className="font-bold text-blue-600 text-xl">MyApp</span>
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/tasks" className="hover:underline">Tasks</Link>
        <Link to="/api" className="hover:underline">API</Link>
      </div>
    </nav>
  );
}