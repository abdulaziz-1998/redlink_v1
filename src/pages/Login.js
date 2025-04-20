// import React from 'react';

// const Login = () => {
//   return (
//     <div className="flex justify-center items-center h-screen">
//       <div className="bg-white p-6 rounded shadow-lg w-96">
//         <h2 className="text-2xl font-bold">Login</h2>
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full p-2 border mt-4"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full p-2 border mt-2"
//         />
//         <button className="w-full mt-4 bg-red-500 text-white py-2 rounded">
//           Login
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://127.0.0.1:5055/api/admin/login',
        formData
      );
      localStorage.setItem('token', res.data.token);
      // Optionally store user info too
      localStorage.setItem('admin', JSON.stringify(res.data));
      navigate('/dashboard'); // ✅ Redirect to Dashboard
    } catch (err) {
      console.error(err);
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow-md rounded-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full mb-4 border px-3 py-2 rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full mb-4 border px-3 py-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
