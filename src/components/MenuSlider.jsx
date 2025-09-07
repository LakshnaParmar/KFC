import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import menuOne from '../assets/menuOne.png'
import menuTwo from '../assets/menuTwo.png'
import menuThree from '../assets/menuThree.png'
import menuFour from '../assets/menuFour.png'
import menuFive from '../assets/menuFive.png'
import menuSix from '../assets/menuSix.png'
import menuSeven from '../assets/menuSeven.png'
import menuBg from '../assets/menuBg.png'

const menuCard = [
  {
    id: 1,
    img: menuOne,
    title: 'Promotion'
  },
  {
    id: 2,
    img: menuTwo,
    title: 'Everyday Value'
  },
  {
    id: 3,
    img: menuThree,
    title: 'Ala-Carte-&-Combo'
  },
  {
    id: 4,
    img: menuFour,
    title: 'Signature Boxes'
  },
  {
    id: 5,
    img: menuFive,
    title: 'Sharing'
  },
  {
    id: 6,
    img: menuSix,
    title: 'Snack-&-beverage'
  },
  {
    id: 7,
    img: menuSeven,
    title: 'Midnight(Start-12am)'
  },
]

export default function MenuSlider() {
  return (
    <div className="bg-black text-white py-10">
      <h2 className="text-2xl font-bold mb-6 px-6">
        EXPLORE MENU
        <span className="block w-16 h-[2px] bg-red-600 mt-1"></span>
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={0}
        slidesPerView={5}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 5 },
        }}
      >
        {menuCard.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="">
              <img src={menuBg} alt="" className="relative w-[100%]"/>
            <div className="w-[200px] text-center absolute bottom-15 left-5">
              <img src={item.img} alt="" className="w-[145px]  ml-5"/>
              <h2>{item.title}</h2>
              <span className="block w-12 h-[5px] bg-red-600 ml-18 "></span>
            </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
