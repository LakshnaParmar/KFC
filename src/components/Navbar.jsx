import { RiMenu2Line } from "react-icons/ri";
import kfc from '../assets/kfc.png'
import delivery from '../assets/delivery.png'
import pickup from '../assets/pickup.png'

const Navbar = () => {
    return (
        <>
            <div className="w-[60%] bg-neutral-700">
                <button>Login</button>
            </div>

            
            <div className="bg-black py-6 flex items-center justify-between px-15">
                <div className="w-[400px] flex items-center justify-evenly">
                    <RiMenu2Line className="text-white text-3xl" />
                    <img src={kfc} alt="" />
                    <button className="h-[45px] w-[120px] border-2 border-red-700 text-white bg-neutral-900 font-semibold rounded flex justify-evenly items-center ">
                        <img src={delivery} alt="" className="w-7" /> DELIVERY
                    </button>
                    <button className="h-[45px] w-[100px] bg-neutral-900 text-white font-semibold rounded flex justify-evenly items-center ">
                        <img src={pickup} alt="" className="w-7" /> PICKUP
                    </button>
                </div>

                <div className="flex">
                    <button className="h-[45px] w-[120px] border-2 border-red-700 text-white font-semibold rounded flex justify-evenly items-center ">
                        <img src={delivery} alt="" className="w-7" /> DELIVERY
                    </button>
                    <button className="bg-red-700 text-white font-semibold rounded py-1 px-2">
                        LOGIN
                    </button>
                </div>
            </div>
        </>
    )
}

export default Navbar
