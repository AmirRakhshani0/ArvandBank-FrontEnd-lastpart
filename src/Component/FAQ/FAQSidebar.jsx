import React from "react";

function FAQSidebar({ currentCategory, onChangeCategory }) {
  const categories = [
    { key: "general", label: "عمومی" },
    { key: "bank-card", label: "کارت بانکی" },
    { key: "open-account", label: "باز کردن حساب" },
    { key: "transactions", label: "تراکنش ها" },
    { key: "profile", label: "حساب کاربری" },
    { key: "loan", label: "وام" },
  ];

  return (
    <nav className="flex flex-col gap-6">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onChangeCategory(cat.key)}
          className={`
            relative w-full text-right pr-6 py-2 transition-all
            ${currentCategory === cat.key
              ? "text-blue-600 dark:text-white font-bold"
              : "text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white"}
          `}
        >
          {cat.label}
          {/* خط شاخص سمت راست */}
          {currentCategory === cat.key && (
            <span className="absolute right-[-32px] top-0 h-full w-1.5 bg-blue-600 dark:bg-white rounded-l-full"></span>
          )}
        </button>
      ))}
    </nav>
  );
}

export default FAQSidebar;