// components/login/LoginBackground.jsx
const SingUpBackground = () => {
  return (
    <div
      className="absolute inset-0 z-0 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/Log In.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-blue-700 via-transparent opacity-60"></div>
    </div>
  );
};

export default SingUpBackground;
