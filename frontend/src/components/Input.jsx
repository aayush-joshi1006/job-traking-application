export default function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 mb-1 font-medium">{label}</label>
      <input
        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
        {...props}
      />
    </div>
  );
}
