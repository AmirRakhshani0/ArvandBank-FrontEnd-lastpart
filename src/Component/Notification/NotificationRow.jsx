import React, { useState } from 'react';

const NotificationRow = ({ title, initialChecked = false, disabled = false }) => {
  const [isOn, setIsOn] = useState(initialChecked);

  return (
    <div className="flex flex-col md:flex-row items-center md:items-center justify-center gap-10">
      <span className="text-gray-700 font-medium w-48 text-right">{title}</span>
      <div className={`flex flex-wrap items-center gap-8 md:gap-12 flex-1 justify-start ${disabled ? 'opacity-40' : ''}`}>
        
        {/* Toggle Switch */}
        <div className="relative inline-block w-12 h-6 align-middle select-none">
          <input 
            type="checkbox" 
            checked={isOn} 
            onChange={() => !disabled && setIsOn(!isOn)}
            id={`toggle-${title}`}
            className="toggle-checkbox hidden"
          />
          <label 
            htmlFor={`toggle-${title}`}
            className={`block overflow-hidden h-6 rounded-full cursor-pointer transition-colors duration-300 ${isOn ? 'bg-[#5677ff]' : 'bg-gray-300'}`}
          >
            <span 
              className={`block w-5 h-5 mt-0.5 bg-white rounded-full shadow transform transition-transform duration-300 ${isOn ? '-translate-x-6' : '-translate-x-0.5'}`}
              style={{ marginRight: '2px' }}
            ></span>
          </label>
        </div>

        {/* Checkboxes */}
        <div className="flex items-center gap-16">
          {['پیامک', 'ایمیل', 'سایت'].map((label) => (
            <label key={label} className="flex items-center flex-row-reverse gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                disabled={disabled || !isOn}
                className="w-5 h-5 rounded border-gray-300 text-[#5677ff] focus:ring-[#5677ff] cursor-pointer disabled:cursor-not-allowed"
              />
              <span className={`text-sm transition-colors ${!isOn ? 'text-gray-300' : 'text-gray-600'}`}>{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationRow;