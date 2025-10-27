export default function Button({ 
  children, 
  variant = "primary", 
  className = "", 
  ...props 
}) {
  const baseStyles =
    "px-4 py-2 rounded font-semibold focus:outline-none transition-colors transform duration-200 hover:scale-105";

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  const combined = `${baseStyles} ${variants[variant]} ${className}`;

  return (
    <button className={combined} {...props}>
      {children}
    </button>
  );
}