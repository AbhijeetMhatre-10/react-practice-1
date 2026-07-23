import React from "react";

const UserCard = ({user, setToggle}) => {
  return (
    <div className="w-full max-w-lg mx-auto space-y-4">
          <div
            // key={user.id}
            className="flex flex-col items-center justify-between bg-white shadow-md rounded-lg p-5 border"
          >
            {/* User Details */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {user.name}
              </h2>
              <p className="text-gray-600">{user.email}</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button onClick={() => setToggle((prev) => !prev)} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition">
                Update
              </button>

              <button onClick={() => setToggle((prev) => !prev)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition">
                Delete
              </button>
            </div>
          </div>
    </div>
  );
};

export default UserCard;