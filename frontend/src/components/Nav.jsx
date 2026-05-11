import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav className="bg-gray-700 text-white px-8 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="font-bold text-2xl tracking-wide">
          <Link to="/">CRPMS</Link>
        </h1>
        <ul className="flex gap-8 capitalize mt-3 text-sm font-medium">
          <li className="transition-all duration-300 hover:text-blue-900">
            <Link to="/cars">cars</Link>
          </li>
          <li className="transition-all duration-300 hover:text-blue-900">
            <Link to="/services">services</Link>
          </li>
          <li className="transition-all duration-300 hover:text-blue-900">
            <Link to="/servicerecords">service records</Link>
          </li>
          <li className="transition-all duration-300 hover:text-blue-900">
            <Link to="/payments">payments</Link>
          </li>
          <li className="transition-all duration-300 hover:text-blue-900">
            <Link to="/reports">reports</Link>
          </li>
        </ul>

        <button
          onClick={handleLogout}
          className="bg-red-700 rounded-[10pxn] text-white cursor-pointer uppercase py-4 px-2"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Nav;
