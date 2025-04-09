// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Feedback = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     service: '',
//     phone: '',
//     comment: '',
//   });

//   const navigate = useNavigate(); // Navigation hook

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//     alert('Thank you for your feedback!');
//     navigate('/'); // ✅ Redirect to homepage
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md rounded-lg p-8 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Feedback Form</h2>

//         <label className="block mb-4">
//           <span className="text-gray-700">Name</span>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
//             required
//           />
//         </label>

//         <label className="block mb-4">
//           <span className="text-gray-700">Service Type</span>
//           <input
//             type="text"
//             name="service"
//             value={formData.service}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
//             required
//           />
//         </label>

//         <label className="block mb-4">
//           <span className="text-gray-700">Phone Number</span>
//           <input
//             type="text"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
//             required
//           />
//         </label>

//         <label className="block mb-4">
//           <span className="text-gray-700">Comment</span>
//           <textarea
//             name="comment"
//             value={formData.comment}
//             onChange={handleChange}
//             className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 h-24 resize-none focus:outline-none focus:ring-red-500 focus:border-red-500"
//             required
//           ></textarea>
//         </label>

//         <button
//           type="submit"
//           className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition"
//         >
//           Submit Feedback
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Feedback;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    service: '',
    phone: '',
    comment: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: formData.name,
      phone: formData.phone,
      serviceType: formData.service,
      comment: formData.comment,
    };

    try {
      await axios.post('http://127.0.0.1:5055/api/feedback/add', payload);
      alert('Thank you for your feedback!');
      navigate('/');
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Failed to send feedback. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Feedback Form</h2>

        <label className="block mb-4">
          <span className="text-gray-700">Name</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">Service Type</span>
          <input
            type="text"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
            required
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">Phone Number</span>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-red-500 focus:border-red-500"
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700">Comment</span>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 h-24 resize-none focus:outline-none focus:ring-red-500 focus:border-red-500"
          ></textarea>
        </label>

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition"
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;
