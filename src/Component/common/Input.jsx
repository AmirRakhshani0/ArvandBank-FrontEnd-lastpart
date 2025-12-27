// components/common/Input.jsx
const Input = ({ type = "text", placeholder }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="text-xs mt-1 h-10 border border-gray-200 w-full px-3 py-2 rounded-md shadow-sm
                 focus:outline-none focus:ring-indigo-500 focus:border-indigo-600"
    />
  );
};

export default Input;
