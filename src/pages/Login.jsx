// pages/Login.jsx
import AuthLayout from "../layouts/AuthLayout";
import LoginBackground from "../Component/login/LoginBackground";
import LoginForm from "../Component/login/LoginForm";

const Login = () => {
  return (
    <AuthLayout>
      <LoginBackground />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <LoginForm />
        <p className="text-xs text-white mt-4 custom-font text-center">
          حریم خصوصی و امنیت | ایجاد شده توسط تیم طراحی بانک اروند ۱۴۰۳
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
