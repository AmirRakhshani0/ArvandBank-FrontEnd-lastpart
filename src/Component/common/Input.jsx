// components/common/Input.jsx

// اضافه کردن value و onChange به ورودی‌ها
const Input = ({ type = "text", placeholder, value, onChange }) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value} // مقدار را از پدر می‌گیرد
      onChange={onChange} // تغییرات را به پدر خبر می‌دهد
      className="text-xs mt-1 h-10 border border-gray-200 w-full px-3 py-2 rounded-md shadow-sm
                 focus:outline-none focus:ring-indigo-500 focus:border-indigo-600"
    />
  );
};

export default Input;