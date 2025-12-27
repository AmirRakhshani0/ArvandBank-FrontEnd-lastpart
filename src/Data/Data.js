const dashboardProps = {
    user: {
        name: "علی محمدی",
        role: "کاربر عادی",
    },

    cards: [
        {
            id: "card-1",
            number: "3949 1478 2365 9065",
            balance: 175087000,
            currency: "ریال",
            actions: [
                { key: "transfer", label: "انتقال" },
                { key: "bill", label: "قبض" },
                { key: "more", label: "سایر" },
            ],
        },
    ],

    transactions: [
        {
            id: "tr-1",
            type: "واریز",
            amount: 21646000,
            date: "1403/06/26 21:15",
            status: "موفق",
        },
        {
            id: "tr-2",
            type: "برداشت",
            amount: 31100000,
            date: "1403/06/26 15:13",
            status: "موفق",
        },
        {
            id: "tr-3",
            type: "برداشت",
            amount: 19235000,
            date: "1403/04/23 12:12",
            status: "ناموفق",
        },
    ],

    summary: {
        totalDeposit: 120000000,
        totalWithdrawal: 120000000,
        totalSavings: 120000000,
    },

    loan: {
        types: [
            { key: "home", label: "وام مسکن", active: true },
            { key: "marriage", label: "وام ازدواج", active: false },
            { key: "qard", label: "وام قرض‌الحسنه", active: false },
        ],
        progress: 70,
        remainingAmount: 45000000,
        dueDays: 14,
        totalInstallments: 3,
        paidInstallments: 2,
        buttonText: "پرداخت قسط",
    },

    promo: {
        title: "دریافت مستقیم اروند همراه",
        description: "بانک اروند: امنیت مالی، آسایش فردا",
        apps: [
            { name: "آپ" },
            { name: "سکه" },
            { name: "مای‌کارت" },
        ],
    },

    menuItems: [
        { id: "dashboard", label: "داشبورد", active: true },
        { id: "account", label: "مدیریت حساب" },
        { id: "payments", label: "پرداخت" },
        { id: "cards", label: "مدیریت کارت" },
        { id: "loans", label: "مدیریت وام" },
        { id: "security", label: "امنیت و تنظیمات" },
        { id: "services", label: "خدمات مشتریان" },
    ],
};

export default dashboardProps;
