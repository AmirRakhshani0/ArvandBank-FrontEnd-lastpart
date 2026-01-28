// components/login/RememberMe.jsx
import { useEffect, useState } from "react";

const RememberMe = () => {
  const [remember, setRemember] = useState(false);

  // load saved value
  useEffect(() => {
    const saved = localStorage.getItem("rememberMe");
    if (saved === "true") setRemember(true);
  }, []);

  // save on change
  useEffect(() => {
    localStorage.setItem("rememberMe", remember);
  }, [remember]);

  return (
    <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
      <input
        type="checkbox"
        checked={remember}
        onChange={(e) => setRemember(e.target.checked)}
        className="h-4 w-4"
      />
      مرا به خاطر بسپار
    </label>
  );
};

export default RememberMe;
