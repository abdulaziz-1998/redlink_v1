// const Dashboard = () => {
//   const user = JSON.parse(localStorage.getItem('admin'));
//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mt-24">Welcome, {user?.name}</h1>
//     </div>
//   );
// };

// export default Dashboard;
import React from 'react';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-4">
          <button className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition">
            Button
          </button>
        </div>
        <ul className="divide-y">
          {[
            { name: 'Yahya', type: 'Contract', color: 'border-l-blue-500' },
            {
              name: 'Khalid',
              type: 'Fast service',
              color: 'border-l-cyan-500',
            },
            { name: 'Mussa', type: 'Contract', color: 'border-l-blue-500' },
            { name: 'Ibrahim', type: 'Contract', color: 'border-l-yellow-500' },
            { name: 'Majid', type: 'Contract', color: 'border-l-yellow-500' },
            { name: 'Abdullah', type: 'Contract', color: 'border-l-red-500' },
            {
              name: 'Khalid',
              type: 'Fast service',
              color: 'border-l-green-500',
            },
          ].map((item, index) => (
            <li
              key={index}
              className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${item.color} border-l-4`}
            >
              <p className="font-medium">Appointment 01</p>
              <p className="text-sm text-gray-500">
                {item.name} — {item.type}
              </p>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Header Info */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold">Yahya</h1>
            <p className="text-gray-600 mt-1">
              +968 0000 0000 &nbsp; email@example.com
            </p>
            <p className="mt-1">
              Appointment Date and time: <strong>10:00 PM - 10/05/2023</strong>
            </p>
          </div>
          <div className="mt-4 md:mt-0 space-y-1">
            <p>
              Client type: <strong>Individual</strong>
            </p>
            <p>
              Appointment type: <strong>Contract</strong>
            </p>
            <div className="relative inline-block mt-2">
              <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                Button
              </button>
              <div className="absolute right-0 mt-1 bg-white shadow rounded text-sm py-2 w-32">
                <div className="hover:bg-gray-100 px-4 py-1">Activity</div>
                <div className="hover:bg-gray-100 px-4 py-1">Quotation</div>
                <div className="hover:bg-gray-100 px-4 py-1">Operation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Quotes */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">Quotes</h2>
          <div className="bg-white rounded shadow p-4">
            <p className="mb-2">Full option service Invoice</p>
            <p className="text-sm text-gray-500">Created by abdulaziz</p>
            <p className="text-sm text-gray-500">
              Approval: <strong>APPROVED</strong>
            </p>
            <p className="text-sm text-gray-500 mb-4">Notes:</p>
            <div className="flex flex-wrap gap-2">
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Send
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                View
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Edit
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Paid
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Approve
              </button>
            </div>
          </div>
        </section>

        {/* Section: Current Operation */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">Current Operation</h2>
          <div className="bg-white rounded shadow p-4">
            <p className="mb-2">Full option service Invoice</p>
            <p className="text-sm text-gray-500">Assign to whoever</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <p>Stage: </p>
              <p>Status: In Progress</p>
            </div>
            <p className="text-sm text-gray-500 mb-4">Notes:</p>
            <div className="flex flex-wrap gap-2">
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Send
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Track Operation
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Approve
              </button>
            </div>
          </div>
        </section>

        {/* Section: Invoices */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">Invoices</h2>
          <div className="bg-white rounded shadow p-4">
            <p className="mb-2">Full option service Invoice</p>
            <p className="text-sm text-gray-500">Assign to whoever</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <p>Stage: </p>
              <p>Status: Paid</p>
            </div>
            <p className="text-sm text-gray-500 mb-4">Notes:</p>
            <div className="flex flex-wrap gap-2">
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                View
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Edit Quotation
              </button>
              <button className="bg-blue-500 text-white px-4 py-1 rounded">
                Resend
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
