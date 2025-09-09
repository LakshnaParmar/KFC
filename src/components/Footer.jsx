import React from "react";
import kfc from "../assets/kfc.png";
import downloadOne from "../assets/downloadOne.png";
import downloadTwo from "../assets/downloadTwo.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white w-full py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">

        {/* Column 1 */}
        <div>
          <ul className="space-y-2 text-base sm:text-lg">
            <li>About Us</li>
            <li>Mitao Bhook</li>
            <li>Mitao Bhook - Scholarship</li>
            <li>Privacy Policy</li>
            <li>Career</li>
          </ul>
          <p className="mt-6 text-sm sm:text-base font-semibold">
            © 2025 KFC. All rights reserved
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <img src={kfc} alt="KFC Logo" className="mb-4" />
          <ul className="space-y-2 text-base sm:text-lg">
            <li>Contact Us</li>
            <li>Store Locator</li>
            <li>Track Order</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col items-start sm:items-center">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-white rounded-full flex justify-center items-center">
              <a href="https://www.youtube.com/channel/UCg4hfdWApV0Uea6aFW7PZUg">  <FaYoutube className="text-red-700 text-2xl" /></a>
            </div>
            <div className="w-10 h-10 bg-white rounded-full flex justify-center items-center">
              <a href="https://www.instagram.com/kfcpakistanofficial/?hl=en"><FaInstagram className="text-black text-2xl" /></a>
            </div>
            <div className="w-10 h-10 bg-white rounded-full flex justify-center items-center">
              <a href="https://web.facebook.com/KFCPakistan/?_rdc=1&_rdr#"><FaFacebookF className="text-blue-800 text-2xl" /></a>
            </div>
          </div>
          <ul className="mt-6 text-base sm:text-lg">
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="flex flex-col items-start sm:items-end">
          <img src={downloadOne} alt="Download App 1" className="mb-4 w-36 sm:w-40" />
          <img src={downloadTwo} alt="Download App 2" className="w-36 sm:w-40" />
          <ul className="mt-4">
            <li className="text-red-700 text-base sm:text-lg font-semibold">Powered by</li>
            <li className="text-white underline text-sm sm:text-base">
              SimpleX Technology Solutions
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
