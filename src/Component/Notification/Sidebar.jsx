import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 1, title: 'اطلاع رسانی ورود' },
    { id: 2, title: 'مدیریت دسته بندی' },
    { id: 3, title: 'اطلاع رسانی پشتیبان' },
    { id: 4, title: 'اطلاع رسانی تسهیلات' },
  ];

  return (
    <div className="w-full md:w-1/4 border-l border-gray-100 p-4 bg-gray-50/30">
      <ul className="space-y-4 text-right">
        {menuItems.map((item) => (
          <li
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`${
              activeTab === item.id
                ? 'text-[#5677ff] font-bold border-r-4 border-[#5677ff] bg-blue-50/50'
                : 'text-gray-500 hover:text-[#5677ff]'
            } pr-3 py-2 rounded-l-lg cursor-pointer transition-all duration-200`}
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;