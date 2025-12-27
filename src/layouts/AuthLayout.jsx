// layouts/AuthLayout.jsx
const AuthLayout = ({ children }) => {
  return (
    <div dir="rtl" className="relative min-h-screen w-full overflow-hidden">
      {children}
    </div>
  );
};

export default AuthLayout;
