import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../common/Input";
import RememberMe from "./RememberMe";
import LoadingPage from "../../pages/Loading";


const LoginForm = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/v1/login", {
        username: username,
        password: password,
      }, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      // لاگ کردن پاسخ سرور برای اطمینان از صحت داده‌ها
      console.log("ورود موفقیت آمیز بود. داده دریافت شده:", response.data);

      // ۱. ذخیره توکن در حافظه مرورگر
      // توجه: اگر در کنسول دیدی نام فیلد چیزی جز access_token است، اینجا را اصلاح کن
      const token = response.data.access_token;

      if (token) {
        localStorage.setItem("user_token", token);

        // ۲. تغییر وضعیت دسترسی در App.jsx
        if (typeof setIsAuthenticated === "function") {
          setIsAuthenticated(true);
        }

        // ۳. انتقال کاربر به داشبورد
        navigate("/dashboard");
      } else {
        setErrorMessage("توکنی از سرور دریافت نشد.");
      }

    } catch (err) {
      console.error("خطای ورود:", err.response);
      // مدیریت خطاها (نام کاربری اشتباه، سرور خاموش و ...)
      setErrorMessage(err.response?.data?.message || "خطا در برقراری ارتباط با سرور");
    } finally {
      setLoading(false);
    }
    
   
  };
   if(loading){
      return <LoadingPage />;
    }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-96 relative z-10">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="text-center">
          <img src="/images/Logo.png" className="h-10 mx-auto mb-4" alt="Logo" />
          <p className="text-xs font-bold text-indigo-800 custom-font">
            مشتری گرامی در صورت بروز مشکل در هنگام ورود به نت بانک خواهشمند است
            حافظه نهان مرورگر خود را پاک نمایید
          </p>
        </div>

        {/* نمایش پیام خطا در صورت وجود */}
        {errorMessage && (
          <div className="text-red-500 text-[10px] text-center bg-red-50 p-2 rounded border border-red-200">
            {errorMessage}
          </div>
        )}

        <Input
          type="text"
          placeholder="نام کاربری"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input
          type="password"
          placeholder="کلمه عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex justify-between items-center text-xs">
          <a href="#" className="text-indigo-500 hover:text-indigo-600">
            فراموشی رمز عبور
          </a>
          <RememberMe />
        </div>

        <div className="flex justify-between items-center p-2 h-14 border rounded bg-gray-50">
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input type="checkbox" className="h-5 w-5" required /> من ربات نیستم
          </label>
          <img src="/images/svg-icons/ReCaptcha Logo Container.svg" className="h-12" alt="Captcha" />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-xs py-2 rounded-md text-white transition-all ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-700'
            }`}
        >
          {loading ? "در حال بررسی..." : "ورود"}
        </button>
      </form>

      <div className="mt-3 text-center text-sm font-bold text-gray-600">
        <a href="#" className="hover:text-indigo-800">
          نیاز به راهنمایی دارید؟
        </a>
      </div>

      <div className="mt-3 text-center text-sm font-bold text-gray-600">
        <Link to="/SingUp" className="hover:text-indigo-800">
          ایجاد حساب
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;