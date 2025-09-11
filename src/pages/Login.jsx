import React from "react";
import { FaLessThan } from "react-icons/fa6";
import loginanimation from "../assets/loginanimation.gif";
import { FaGoogle } from "react-icons/fa";

const Login = () => {
  return (
    <div className="py-20.5 bg-black flex justify-center items-center">
      <div className="bg-neutral-800 rounded w-full max-w-5xl flex flex-col md:flex-row overflow-hidden shadow-lg">
        <div className="relative flex justify-center items-cente w-full md:w-1/2">
          <div className="absolute top-5 left-5 border-2 border-red-700 bg-black text-white h-8 w-8 flex justify-center items-center rounded-full cursor-pointer hover:bg-red-700 transition">
            <FaLessThan className="w-3" />
          </div>

          <img
            src={loginanimation}
            alt="Login Animation"
            className="w-[60%] sm:w-[50%] md:w-[70%] lg:w-[75%] object-contain"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center items-center py-5 sm:p-10">
          <div className="w-[350px]">
            <h1 className="text-white text-2xl sm:text-3xl font-bold mb-6 text-center md:text-left">
            Welcome!
          </h1>
          </div>

          <div className="bg-neutral-700 w-full max-w-[350px] rounded-t-2xl">
            <p className="text-[12px] sm:text-[13px] text-white mb-1 px-3 pt-2">
              Phone Number (3xxxxxxxxxx)
            </p>
            <form className="flex items-center px-3">
              <label
                htmlFor="num"
                className="text-white font-semibold flex items-center"
              >
                +92 <span className="text-2xl mx-1">|</span>
              </label>
              <input
                id="num"
                type="number"
                className="bg-transparent flex-1 ml-2 text-white caret-white focus:outline-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-gray-400"
              />
            </form>
            <hr className="text-white w-full hover:text-black font-bold"/>
          </div>

          <button className="text-white py-3 bg-rose-900 rounded-lg w-full max-w-[350px] text-[14px] font-semibold mt-6 hover:bg-pink-800 transition">
            LOGIN
          </button>

          <button className="text-white py-3 bg-red-600 rounded-lg cursor-pointer w-full max-w-[350px] text-[14px] font-semibold mt-3 flex items-center hover:bg-red-500 transition">
            <FaGoogle className="text-[18px] mx-5" /><span className="mx-12">LOGIN WITH GOOGLE</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
