'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/authContext';

export default function Header() {
  const [isCartOpen, setCartOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const { user, setUser} = useAuth();
  
  const cartRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => { 
    setUser(null); 
    localStorage.removeItem("authToken");
  };

  return (
    <header className="sticky top-0 w-full bg-white shadow z-50">
      <div className="container-full mx-auto px-12 py-6 flex justify-between items-center">
        {/* Left: Menu */}
        <button className="flex items-center flex-1">
          <Image src="/images/icon/menu.png" alt="menu" width={32} height={32} />
          <span className="text-base font-medium uppercase ps-2 pt-1 hidden lg:block">Menu</span>
        </button>

        {/* Center: Logo */}
        <div className="text-center flex justify-center flex-1">
          <Link href="/">
            <Image src="/images/icon/logo.png" alt="logo" width={155} height={54} />
          </Link>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center mx-auto gap-6 relative justify-end flex-1">
          {/* Search */}
          <button className="pointer">
            <Image src="/images/icon/search.png" alt="search" width={32} height={32} />
          </button>


          {/* User Dropdown */}
          {user && (
            <>
              {/* Wishlist */}
              <Link href="/wishlist" className="hidden lg:block pointer">
                <Image src="/images/icon/wishlist.png" alt="wishlist" width={32} height={32} />
              </Link>

              {/* Cart Dropdown */}
              <div className="relative" ref={cartRef}>
                <button onClick={() => setCartOpen(!isCartOpen)} className='pointer'>
                  <Image src="/images/icon/shopping.png" alt="cart" width={32} height={32} />
                </button>
                {isCartOpen && (
                  <div className="absolute w-[500px] md:min-w-[500px] max-w-[100%] right-0 mt-2 bg-white shadow-lg p-4 z-50">
                    <p className="font-semibold mb-6">Shopping bag (1)</p>
                    <div className="flex gap-2 mb-4">
                      <Image src="/images/icon/shoping-img.png" alt="product" width={60} height={60} />
                      <div className="flex flex-col justify-between text-sm">
                        <p>Olive Half-Daisies Chiffon Lehengha</p>
                        <p>Qty: 1 | Size: S | Color: Pink</p>
                        <div className="flex justify-between">
                          <span>₹10,500.00</span>
                          <a href="#" className="text-primary">Remove</a>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Subtotal</span>
                      <span>₹10,500.00</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Delivery</span>
                      <span>Free</span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Link href="/cart" className="btn btn-outline btn-sm w-1/2 text-center">View bag</Link>
                      <Link href="/checkout" className="btn btn-primary btn-sm w-1/2 text-center">Checkout</Link>
                    </div>
                  </div>
                )}
              </div>
              <div className="relative hidden lg:block" ref={userMenuRef}>
                <button onClick={() => setUserMenuOpen(!isUserMenuOpen)} className='pointer'>
                  <Image src="/images/icon/user.png" alt="user" width={32} height={32} />
                </button>
                {isUserMenuOpen && (
                  <ul className="absolute right-0 mt-2 w-56 bg-white shadow-lg z-50 text-sm">
                    <li className="px-4 py-2">Hello {user && <span>{user.name}</span>}</li>
                    <li><Link href="/order" className="block px-4 py-2 hover:bg-gray-100">Order</Link></li>
                    <li><Link href="/location" className="block px-4 py-2 hover:bg-gray-100">Shipping & Billing</Link></li>
                    <li><Link href="/download" className="block px-4 py-2 hover:bg-gray-100">Download</Link></li>
                    <li><Link href="/account" className="block px-4 py-2 hover:bg-gray-100">Account Details</Link></li>
                    <li><Link href="/coupon" className="block px-4 py-2 hover:bg-gray-100">My Coupon</Link></li>
                    <li onClick={handleLogout}>
                      <button className="block px-4 py-2 hover:bg-gray-100 w-full text-left">Logout</button>
                    </li>
                  </ul>
                )}
              </div>
            </>
          )}

          {/* Login Button - Only if NOT logged in */}
          {!user && (
            <Link href="/login" className="btn py-2 px-6 leading-none btn-primary btn-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
