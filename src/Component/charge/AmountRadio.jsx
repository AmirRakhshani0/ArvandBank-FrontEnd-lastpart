import React from 'react';

function AmountRadio({ label, defaultChecked }) {
  return (
    <label className="flex items-center cursor-pointer select-none group">
      <input 
        type="radio" 
        name="amount" 
        defaultChecked={defaultChecked} 
        className="ml-2 w-4 h-4 accent-blue-600 dark:accent-white" 
      />
      <span className="text-gray-700 dark:text-white text-lg group-hover:text-blue-600 transition-colors">
        {label}
      </span>
    </label>
  );
}

export default AmountRadio;