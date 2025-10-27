export default function Card({ title, children, className = "" }) {
  return (
    <div
  className={`bg-white dark:bg-gray-800 border rounded shadow p-5 transition transform hover:shadow-lg hover:scale-[1.02] ${className}`}
>
      {title && <h2 className="text-lg font-bold mb-2">{title}</h2>}
      <div>{children}</div>
    </div>
  );
}