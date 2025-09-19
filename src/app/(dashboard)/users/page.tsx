"use client";

import { useState } from "react";
import { useFetch } from "@/hooks/useFetch";
import type { User } from "@/types/user";
import { motion, AnimatePresence } from "framer-motion";

const UserListPage = () => {
  const { data: users, loading, error } = useFetch<User[]>("/users");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  return (
    <>
      <div className="p-8 flex-1">
        <h1 className="text-2xl font-bold mb-6">Users</h1>
        {loading && (
          <motion.div
            className="w-full overflow-x-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <table className="min-w-full bg-white rounded-xl shadow-lg border border-gray-200 text-sm sm:text-base">
              <tbody>
                {[...Array(10)].map((_, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-2 py-2 sm:px-6 sm:py-4">
                      <div className="h-4 w-24 sm:w-32 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="px-2 py-2 sm:px-6 sm:py-4">
                      <div className="h-4 w-32 sm:w-40 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                    <td className="px-2 py-2 sm:px-6 sm:py-4">
                      <div className="h-4 w-20 sm:w-28 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
        {error && <div className="text-red-500">Error: {error}</div>}
        {users && (
          <div className="w-full overflow-x-auto max-w-[350px] sm:max-w-[45px] md:max-w-full">
            <table className="w-full border border-gray-200 bg-white rounded-xl shadow-md text-sm sm:text-base">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-blue-100">
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 whitespace-nowrap">
                    Company
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(users) &&
                  users.map((user, idx) => (
                    <tr
                      key={user.id}
                      className={`cursor-pointer transition-colors ${
                        idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-blue-100/60`}
                      onClick={() => setSelectedUser(user)}>
                      <td className="px-4 py-4 text-gray-900 font-medium whitespace-nowrap">
                        {user.name}
                      </td>
                      <td className="px-4 py-4 text-blue-700 underline whitespace-nowrap">
                        {user.email}
                      </td>
                      <td className="px-4 py-4 text-gray-600 whitespace-nowrap">
                        {user.company?.name}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
        <AnimatePresence>
          {selectedUser && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedUser(null)}>
              <motion.div
                className="bg-white rounded-xl shadow-lg p-8 min-w-[320px] relative"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()}>
                <button
                  className="absolute top-2 right-2 text-gray-400 hover:text-blue-600"
                  onClick={() => setSelectedUser(null)}
                  aria-label="Close">
                  ×
                </button>
                <h2 className="text-xl font-bold mb-2">{selectedUser.name}</h2>
                <div className="mb-2 text-gray-600">
                  Email: {selectedUser.email}
                </div>
                <div className="mb-2 text-gray-600">
                  Company: {selectedUser.company?.name}
                </div>
                <div className="mb-2 text-gray-600">
                  Phone: {selectedUser.phone}
                </div>
                <div className="mb-2 text-gray-600">
                  Website: {selectedUser.website}
                </div>
                <div className="mb-2 text-gray-600">
                  Username: {selectedUser.username}
                </div>
                <div className="mb-2 text-gray-600">
                  City: {selectedUser.address?.city}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default UserListPage;
