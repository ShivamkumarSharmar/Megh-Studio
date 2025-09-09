import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#fcf9f6] text-[#2b2b2b] text-sm py-10 px-4 border-t-[#ddd] border-t-[1px]"> 
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Left Section */}
        <div className="space-y-4">
          <h2 className="font-semibold">FOLLOW US</h2>
          <div className="flex justify-center md:justify-start items-center gap-4 text-xl">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
          </div>
          <div className="flex items-start justify-center md:justify-start gap-2">
            <FaMapMarkerAlt className="mt-1" />
            <p>
              Ground floor, 49, Meera nagar, Bhuvana, Udaipur,<br />
              Rajasthan, India
            </p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-2">
            <FaPhoneAlt />
            <span>+91 7976385697</span>
          </div>
        </div>
        {/* Center Logo & Links */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 w-[155px] relative">
            <Image src="/images/icon/logo.png" alt="logo" fill sizes="" />
          </div>
          <nav className="flex flex-wrap justify-center gap-4 font-medium mb-2">
            <Link href="/">Home</Link>
            <Link href="/">Women</Link>
            <Link href="/">Men</Link>
            <Link href="/">Lehengas</Link>
            <Link href="/">Kid's</Link>
            <Link href="/">About us</Link>
          </nav>
          <div className="text-xs text-gray-600 flex flex-wrap justify-center gap-3">
            <Link href="/">Terms & Conditions</Link>
            <Link href="/">Privacy policy</Link>
            <Link href="/">Shipping policy</Link>
            <Link href="/">Refunds & Cancellations</Link>
          </div>
        </div>

        {/* Right Section */}  
        <div className="space-y-6 flex flex-col items-center md:items-start"> 
          <div>
            <h2 className="font-semibold">CUSTOMER SERVICE</h2>
            <p>customersupport@meghstudio.com</p>
          </div>
          <div>
            <h2 className="font-semibold">CAREERS/COLLABORATIONS</h2>
            <p>meghstudio.business@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Explore More */}
      <div className="text-center mt-10 text-sm font-medium">
        Explore more:
        <span className="ml-2 text-gray-700">
          <Link href="/">Sarees</Link> |{" "}
          <Link href="/">Men's wear</Link> |{" "}
          <Link href="/">Lehengas</Link> |{" "}
          <Link href="/">Kid’s Wear</Link> |{" "}
          <Link href="/">Suit sets</Link>
        </span>
      </div>
    </footer>
  );
}
