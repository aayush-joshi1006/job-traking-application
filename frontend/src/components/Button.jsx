export default function Button({ children, ...props }) {
  return (
    <button
      className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
      {...props}
    >
      {children}
    </button>
  );
}
