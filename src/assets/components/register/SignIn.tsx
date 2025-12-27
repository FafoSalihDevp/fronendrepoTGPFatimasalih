import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast as Toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../../style/style.css";
import type { LaravelResponse } from "../../../services/api/types/LaravelResponse";
import { authService } from "../../../services/api/auth/authService";
import { AxiosError } from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shakeForm, setShakeForm] = useState(false);

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
   
      const response = await authService.login({
        email: credentials.email,
        password: credentials.password,
      });
      const { access_token,user } = response.data;

      localStorage.setItem("access_token", access_token);
      localStorage.setItem("user", JSON.stringify(user));

      setCount(0);

      Toast.success("Welcome");
      navigate("/dashboard");


      } catch (err: unknown) {

    const error = err as AxiosError<LaravelResponse>;

    const errorMessage = error.response?.data?.message || "Login failed";
    Toast.error(errorMessage);


      setShakeForm(true);
      setTimeout(() => {
        setShakeForm(false);
      }, 500);

      const newCount = count + 1;
      setCount(newCount);

      if (newCount >= 3) {
        setIsLocked(true);
        Toast.error("Sign In failed multiple times, wait 30 seconds");

        setTimeout(() => {
          setCount(0);
          setIsLocked(false);
        }, 30000);
      }
    }
  
  };

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-[#f8f7fa]">
      <div
        className={`bg-white border border-[#e6e4f0] max-w-110 rounded-2xl p-8 z-10 w-full shadow-lg transition-all duration-500 ${
          shakeForm ? "animate-shake" : ""
        }`}
      >
        <h1 className="mb-2 text-2xl font-bold text-[#5a469c] text-center">
          Login
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Welcome To Panda Todos
        </p>

        <form onSubmit={handleSubmit} className={`${shakeForm ? "shake" : ""}`}>
          <div className="flex flex-col gap-4">
            {/* ------------------ Email ------------------*/}
            <div>
              <label
                htmlFor="login-email"
                className="text-[#5a469c] font-medium text-sm mb-1 block"
              >
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  id="login-email"
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-3 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="name@company.com"
                  value={credentials.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* ------------------ Password ------------------*/}
            <div>
              <label
                htmlFor="login-password" // الربط بالعنوان
                className="text-[#695da1] font-medium text-sm mb-1 block"
              >
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  id="login-password" // تعريف معرف فريد
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-3 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={credentials.password}
                  onChange={handleChange}
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9a91c8]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
          </div>

          {/* ------------------ Button ------------------*/}

          <button
            className={`w-full py-3 mt-8 rounded-xl font-bold transition duration-300 shadow-md ${
              isLocked
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#7c69c1] hover:bg-[#6854ac] text-white"
            }`}
            type="submit"
            disabled={isLocked}
          >
            {isLocked ? "Account Locked..." : "SIGN IN"}
          </button>

          <div className="text-center mt-6 text-sm">
            <span className="text-gray-500">Don't have an account? </span>
            <span
              onClick={() => navigate("/signup")}
              className="text-[#7c69c1] font-bold cursor-pointer hover:underline"
            >
              Create Account
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;
