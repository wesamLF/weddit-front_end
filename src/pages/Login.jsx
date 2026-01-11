import { useLogin } from '../context/LoginContext';
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../util/Api';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';




const loginUser = async (data) => {

  const res = await api.post("/login", data);
  return res.data; // token, user info, etc.
};


const Login = () => {

  const { loginInfo, setLoginInfo } = useLogin();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });


  useEffect(() => {
    if (loginInfo?.isLogin) {
      toast.error("try to logout first!");

      navigate("/home", { replace: true });
    }
  }, []);


  const { mutate, isPending, isError } = useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      toast.success("Logged in successfully");
      localStorage.setItem("logininfo", JSON.stringify({ username: data.username, isLogin: true }));
      setLoginInfo({ username: data.username, isLogin: true })
      navigate("/home")


    },

    onError: (error) => {

      // @ts-ignore
      toast.error(error?.response?.data || "Something went wrong");
    },
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutate(formData);

  }
  return (
    <div className="md:px-24">
      <div className="w-full p-8 space-y-6 bg-gray-dark border border-gray-100/5 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-center ">Log in</h2>


        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>

            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-300"
            >
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-gray-dark  border border-gray-700 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 bg-gray-dark  border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-2 mt-2 font-semibold  flex items-center justify-center gap-2 text-white bg-gray-600 rounded-lg hover:bg-gray-500 transition"
          >
            {isPending && (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {isPending ? "Logging in..." : "Login"}
          </button>
          {isError ? <p className='text-red-500'>
            Wrong username or password</p> : <></>}
        </form>

        <div className="text-center text-sm text-gray-400">
          <p>
            Don’t have an account?{" "}
            <Link to="/signup" className="text-gray-300 hover:text-white underline">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login