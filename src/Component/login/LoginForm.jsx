// components/login/LoginForm.jsx
import Input from "../common/Input";
import RememberMe from "./RememberMe";

const LoginForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // اینجا می‌تونی API لاگین رو صدا بزنی
    console.log("Login submitted");
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-96 relative z-10">
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Logo + Info */}
        <div className="text-center">
          <img src="/images/Logo.png" className="h-10 mx-auto mb-4" />
          <p className="text-xs font-bold text-indigo-800 custom-font">
            مشتری گرامی در صورت بروز مشکل در هنگام ورود به نت بانک خواهشمند است
            حافظه نهان مرورگر خود را پاک نمایید
          </p>
        </div>

        {/* Inputs */}
        <Input type="text" placeholder="نام کاربری" />
        <Input type="password" placeholder="کلمه عبور" />

        {/* Remember / Forgot */}
        <div className="flex justify-between items-center text-xs">
          <a href="#" className="text-indigo-500 hover:text-indigo-600">
            فراموشی رمز عبور
          </a>
          <RememberMe />
        </div>

        {/* Captcha */}
        <div className="flex justify-between items-center p-2 h-14 border rounded bg-gray-50">
          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" className="h-5 w-5" /> من ربات نیستم
          </label>
          <img
            src="/images/svg-icons/ReCaptcha Logo Container.svg"
            className="h-12"
            alt="Captcha"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full text-xs py-2 rounded-md text-white bg-indigo-500 hover:bg-indigo-700"
        >
          ورود
        </button>
      </form>

      <div className="mt-3 text-center text-sm font-bold text-gray-600">
        <a href="#" className="hover:text-indigo-800">
          نیاز به راهنمایی دارید؟
        </a>
      </div>
    </div>
  );
};

export default LoginForm;
