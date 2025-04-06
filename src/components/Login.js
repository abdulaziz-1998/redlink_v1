import React from 'react';

const Login = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border mt-4"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mt-2"
        />
        <button className="w-full mt-4 bg-red-500 text-white py-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
