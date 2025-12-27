import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast as Toast } from "react-toastify";
// import Api from "../../../services/api";
import { authService } from "../../../services/api/auth/authService";
import { AxiosError } from "axios";


const SignUp = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ------ Validation before senting data to server------------

    if (formData.password !== formData.confirm) {
      Toast.error("Passwords do not match!");
      return;
    }

    // -------- Prepare data as object Request ---------
    try {
      const requestInput = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      };

      // -------- call register function to connect with server -----------
      const response = await authService.register(requestInput);

      if (response.status === 201) {
        Toast.success(response.data.message || "Account Created Successfully");

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
   } catch (err: unknown) {
  const error = err as AxiosError<{ message?: string }>;

  if (error.response?.status === 422) {
    Toast.error(error.response.data?.message || "Invalid data");
  } else {
    console.error("Registration error:", error);
  }
}}
  

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-[#f8f7fa]">
      <div
        className="bg-white border border-[#e6e4f0] max-w-110 rounded-2xl p-6 sm:p-10 w-full 
        shadow-lg transition-all duration-500"
      >
        <h1 className="mb-2 text-2xl font-bold text-[#5a469c] text-center">
          CREATE AN ACCOUNT
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Join Panda Todos
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            {/*----------------- Username ---------------*/}
            <div>
              <label className="text-[#695da1] font-medium text-sm mb-1 block">
                User Name
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  type="text"
                  name="username"
                  required
                  placeholder="Reda"
                  value={formData.username}
                  onChange={handleChange}
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-2.5 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                />
              </div>
            </div>

            {/*----------------- Email ---------------*/}
            <div>
              <label className="text-[#695da1] font-medium text-sm mb-1 block">
                Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="reda@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-2.5 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                />
              </div>
            </div>

            {/*----------------- Password ---------------*/}
            <div>
              <label className="text-[#695da1] font-medium text-sm mb-1 block">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  placeholder="********"
                  value={formData.password}
                  onChange={handleChange}
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-2.5 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9a91c8]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            {/*----------------- Confirm Password ---------------*/}
            <div>
              <label className="text-[#695da1] font-medium text-sm mb-1 block">
                Confirm Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a91c8]" />
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirm"
                  required
                  placeholder="********"
                  value={formData.confirm}
                  onChange={handleChange}
                  className="bg-[#f3f2f8] border border-[#dcd9e9] rounded-xl px-10 py-2.5 placeholder:text-[#b0acc7] 
                  w-full outline-none text-[#4a4563] focus:border-[#5a469c] focus:bg-white transition-all duration-300"
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9a91c8]"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>
          </div>

          {/*----------------- Register Button ---------------*/}
          <button
            type="submit"
            className="w-full py-3 mt-8 rounded-xl font-bold transition duration-300 shadow-md bg-[#7c69c1] hover:bg-[#6854ac] text-white"
          >
            SIGN UP
          </button>

          <div className="text-center mt-6 text-sm text-gray-500">
            Already Have An Account?
            <span
              onClick={() => navigate("/")}
              className="text-[#7c69c1] ml-1 font-bold cursor-pointer hover:underline"
            >
              SIGN IN
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
