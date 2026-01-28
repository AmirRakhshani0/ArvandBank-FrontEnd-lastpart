// pages/Login.jsx
import AuthLayout from "../layouts/AuthLayout";
import SingUpBackground from "../Component/SignUp/SingUpBackground";
import SingUpForm from "../Component/SignUp/SingForm";

// اضافه کردن { setIsAuthenticated } به عنوان ورودی
const SingUp = ({ setIsAuthenticated }) => {
  return (
    <AuthLayout>
      <SingUpBackground />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        {/* پاس دادن تابع به فرم لاگین */}
        <SingUpForm setIsAuthenticated={setIsAuthenticated} />
        
        <p className="text-xs text-white mt-4 custom-font text-center">
          حریم خصوصی و امنیت | ایجاد شده توسط تیم طراحی بانک اروند ۱۴۰۳
        </p>
      </div>
    </AuthLayout>
  );
};

export default SingUp;