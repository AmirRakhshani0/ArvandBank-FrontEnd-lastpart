// src/Component/SingUp/SingUpForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../common/Input";

const SingUpForm = ({ setIsAuthenticated }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState(""); 
    const [phone, setphone] = useState(""); 
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        // آدرس دقیق بر اساس خروجی php artisan route:list شما
        const API_URL = "http://127.0.0.1:8000/v1/userprofile/save";

        const payload = {
            username: username,
            password: password,
            email: email,
            phone: phone,
            // تولید کد کاربری رندوم برای جلوگیری از خطای Duplicate در دیتابیس
            UserCode: "USR-" + Math.floor(Math.random() * 1000000), 
        };

        try {
            const response = await axios.post(API_URL, payload, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            console.log("پاسخ موفقیت‌آمیز سرور:", response.data);

            // استخراج توکن از پاسخ (مطمئن شوید در لاراول access_token برمی‌گردد)
            const token = response.data.access_token;

            if (token) {
                // ذخیره توکن در LocalStorage
                localStorage.setItem("user_token", token);

                // تغییر وضعیت احراز هویت در App.jsx
                if (typeof setIsAuthenticated === "function") {
                    setIsAuthenticated(true);
                }

                // هدایت به داشبورد
                navigate("/dashboard");
            } else {
                setErrorMessage("حساب ایجاد شد اما توکن دریافت نشد. لطفاً وارد شوید.");
            }

        } catch (err) {
            console.error("خطای کامل ثبت‌نام:", err);
            
            if (err.response) {
                // اگر خطای اعتبار سنجی (422) باشد
                if (err.response.status === 422) {
                    const validationErrors = err.response.data.errors;
                    // نمایش اولین پیام خطای موجود
                    const firstError = Object.values(validationErrors)[0][0];
                    setErrorMessage(firstError);
                } else {
                    setErrorMessage(err.response.data.message || "خطایی در سمت سرور رخ داد");
                }
            } else {
                setErrorMessage("خطا در اتصال! مطمئن شوید سرور لاراول روشن است.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-lg shadow-md w-96 relative z-10">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="text-center">
                    <img src="/images/Logo.png" className="h-10 mx-auto mb-4" alt="Logo" />
                    <h2 className="text-lg font-bold text-indigo-900 mb-2">ایجاد حساب کاربری</h2>
                </div>

                {errorMessage && (
                    <div className="text-red-600 text-[11px] text-center bg-red-50 p-2 rounded border border-red-200 font-bold">
                        {errorMessage}
                    </div>
                )}

                <Input
                    type="text"
                    placeholder="نام کاربری"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <Input
                    type="password"
                    placeholder="کلمه عبور"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <Input
                    type="email"
                    placeholder="ایمیل"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <Input
                    type="text"
                    placeholder="شماره تلفن"
                    value={phone}
                    onChange={(e) => setphone(e.target.value)}
                    required
                />

                <div className="flex justify-between items-center p-2 h-14 border rounded bg-gray-50">
                    <label className="flex items-center gap-2 text-xs cursor-pointer">
                        <input type="checkbox" className="h-5 w-5" required /> من ربات نیستم
                    </label>
                    <img src="/images/svg-icons/ReCaptcha Logo Container.svg" className="h-12" alt="Captcha" />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full text-xs py-2 rounded-md text-white transition-all font-bold ${
                        loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-800 shadow-lg'
                    }`}
                >
                    {loading ? "در حال پردازش..." : "تایید و ایجاد حساب"}
                </button>
            </form>
        </div>
    );
};

export default SingUpForm;