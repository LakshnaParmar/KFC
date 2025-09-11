import { useState } from "react";
import { RiMenu2Line } from "react-icons/ri";
import kfc from "../assets/kfc.png";
import delivery from "../assets/delivery.png";
import pickup from "../assets/pickup.png";
import storeLocator from '../assets/storeLocator.jpg'
import trackingorder from '../assets/trackingorder.jpg'
import exploremenu from '../assets/exploremenu.jpg'
import { NavLink } from "react-router";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Navbar */}
            <div className="bg-black py-6 flex items-center justify-between px-6 relative z-50">
                <div className="w-[400px] flex items-center justify-evenly">
                    {/* Menu Icon */}
                    <RiMenu2Line
                        className="text-white text-3xl cursor-pointer"
                        onClick={() => setOpen(true)}
                    />
                    <img src={kfc} alt="kfc logo" className="h-10" />

                    <button className="h-[45px] w-[120px] border-2 border-red-700 text-white bg-neutral-900 font-semibold rounded flex justify-evenly items-center ">
                        <img src={delivery} alt="" className="w-7" /> DELIVERY
                    </button>
                    <button className="h-[45px] w-[100px] bg-neutral-900 text-white font-semibold rounded flex justify-evenly items-center ">
                        <img src={pickup} alt="" className="w-7" /> PICKUP
                    </button>
                </div>

                <div className="flex gap-3">
                    <button className="h-[45px] w-[120px] border-2 border-red-700 text-white font-semibold rounded flex justify-evenly items-center ">
                        <img src={delivery} alt="" className="w-7" /> DELIVERY
                    </button>
                    <NavLink to="/login">
                        <button className="bg-red-700 text-white font-semibold rounded py-1 px-4">
                            LOGIN
                        </button>
                    </NavLink>
                </div>
            </div>

            {/* Side Menu */}
            <div
                className={`fixed top-0 left-0 w-68 bg-neutral-900 text-white shadow-lg transform ${open ? "translate-x-0" : "-translate-x-full"
                    } transition-transform duration-300 ease-in-out z-50`}
            >
                {/* Menu Items */}
                <NavLink to="/login">
                    <button className="bg-red-700 text-white font-semibold rounded py-2 px-3 m-5">
                        LOGIN
                    </button>
                </NavLink>

                <hr className="mx-5" />

                <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 hover:bg-neutral-500 py-2 px-0.5"><img src={storeLocator} alt="" className="w-6 h-6" /><p className="cursor-pointer text-[18px]">Store Locator</p></div>
                    <div className="flex items-center gap-2 hover:bg-neutral-500 py-2 px-0.5"><img src={trackingorder} alt="" className="w-6 h-6" /><p className="cursor-pointer text-[18px]">Track Order</p></div>
                    <div className="flex items-center gap-2 hover:bg-neutral-500 py-2 px-0.5"><img src={exploremenu} alt="" className="w-6 h-6" /><p className="cursor-pointer text-[18px]">Explore Menu</p></div>
                </div>
                <hr className="mx-5 my-3" />

                <ul className="p-6 space-y-4">
                    <li className="cursor-pointer text-[18px]">About Us</li>
                    <li className="cursor-pointer text-[18px]">FeedBack</li>
                    <li className="cursor-pointer text-[18px]">Terms & Conditions</li>
                    <li className="cursor-pointer text-[18px]">Privacy Policy</li>
                    <li className="cursor-pointer text-[18px]">Contact Us</li>
                    <li className="cursor-pointer text-[18px]">Mitao Bhook</li>
                    <li className="cursor-pointer text-[18px]">Mitao Bhook - Scholorship</li>
                    <li className="cursor-pointer text-[18px]">Careers</li>
                </ul>
            </div>

            {/* Overlay (close when click outside menu) */}
            {open && (
                <div
                    className="fixed inset-0 bg-transparent z-40"
                    onClick={() => setOpen(false)}
                />
            )}
        </>
    );
};

export default Navbar;
