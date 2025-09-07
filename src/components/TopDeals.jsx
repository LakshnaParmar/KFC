import React from "react";
import { FaRegHeart } from "react-icons/fa";
import dealOne from "../assets/dealOne.png";
import dealTwo from "../assets/dealTwo.png";
import dealThree from "../assets/dealThree.png";
import dealFour from "../assets/dealFour.png";

const TopDeals = () => {
    const deals = [
        {
            id: 1,
            image: dealOne,
            title: "Crispy Duo Box",
            desc: "Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large fries + 2...",
            price: "1350",
        },
        {
            id: 2,
            image: dealTwo,
            title: "Xtreme Duo Box",
            desc: "The irresistible combo of 2 Signature Zingers + 2 pcs Hot &...",
            price: "1560",
        },
        {
            id: 3,
            image: dealThree,
            title: "Value Bucket",
            desc: "Enjoy 9 pcs of our Signature Crispy Fried Chicken, hand-breaded in-...",
            price: "2050",
        },
        {
            id: 4,
            image: dealFour,
            title: "Family Festival 3",
            desc: "An ultimate meal for the fam. It includes 4 Zinger burgers + 4...",
            price: "2590",
        },
    ];

    return (
        <div className="bg-black py-12 px-6">
            <h2 className="text-3xl font-bold text-white mb-8 ml-18">
                TOP DEALS
                <span className="block w-22 h-[3px] bg-red-600 mt-1"></span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mx-18">
                {deals.map((item) => (
                    <div
                        key={item.id}
                        className="bg-neutral-900 rounded-2xl flex flex-col relative cursor-pointer"
                    >
                        <div className="flex">
                            <div className="flex gap-1 justify-center w-[90%] ">
                                <div className="bg-red-600 h-6 w-4 "></div>
                                <div className="bg-red-600 h-6 w-4 "></div>
                                <div className="bg-red-600 h-6 w-4 "></div>
                            </div>
                            <div class=" mr-2">
                                <FaRegHeart className="text-red-600 w-6 h-6 mt-3" />
                            </div>
                        </div>

                        {/* Image */}
                        <img
                            src={item.image}
                            alt={item.title}
                            className="w-60 sm:w-68 mx-auto"
                        />

                        <div>
                            <h3 className="font-bold text-white ml-4 text-lg mb-1">{item.title}</h3>
                            <p className="text-gray-300 text-sm ml-4 mb-2">{item.desc}</p>
                            <h4 className="font-bold text-white pb-10  ml-4">Rs {item.price}</h4>

                            <div className="flex justify-center">
                                <button className="bg-red-600 px-2  text-white font-bold text-sm py-1.5 rounded absolute top-[96%] hover:bg-white hover:text-red-600 border-1 border-red-600 transition cursor-pointer">
                                    + ADD TO BUCKET
                                </button>
                            </div>

                        </div>
                    </div>

                ))}
            </div>
        </div>
    );
};

export default TopDeals;