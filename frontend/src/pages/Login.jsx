
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const credentials = { email, password };

    if (credentials.email == "" || credentials.password == "") {
      alert("Please fill up these fields!");
      return;
    }

    axios
      .post(`${import.meta.env.VITE_API_URL}/auth/login`, credentials)
      .then((res) => {
        alert("logged in!");
        localStorage.setItem("token", res.data.token);
        navigate("/cars");
      })
      .catch((err) => {
        console.error(err);
      });
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white w-full max-w-md p-5 rounded-xl text-center">
        <h1 className="p-3 uppercase font-bold">Login Portal</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-1">
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Email..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            name="pwd"
            value={password}
            placeholder="Password..."
            className="border-2 border-black p-2 outline-0 rounded-xl"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="bg-gray-800 rounded-xl h-10 cursor-pointer transition-colors duration-300 text-white hover:bg-black-500"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
