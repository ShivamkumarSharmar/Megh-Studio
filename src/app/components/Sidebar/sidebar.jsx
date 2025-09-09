// components/Sidebar.jsx
"use client";

import Link from "next/link";
import { useAuth } from '@/app/context/authContext';

const Sidebar = () => {
  const { user, setUser} = useAuth();
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("authToken");
  };
  return (
    <aside className="bg-[#f9f7f4] p-6 w-64 min-h-screen text-[#42362d] md:w-[400px]">
      <h2 className="text-xl font-medium mb-6">Hi {user?.name}</h2>
      <nav className="flex flex-col gap-4 text-[15px]">
        <Link href="/profile" className="hover:text-black transition">
          Order
        </Link>
        <Link href="/location" className="font-semibold text-black">
          Shipping &amp; Billing Address
        </Link>
        <Link href="#" className="hover:text-black transition">
          Account Details
        </Link>
        <Link href="" onClick={handleLogout} className="hover:text-black transition">
          Logout
        </Link>
      </nav>
    </aside> 
  );
};

export default Sidebar;
