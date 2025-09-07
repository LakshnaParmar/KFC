import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import slid1 from '../assets/slid1.jpg'
import slid2 from '../assets/slid2.jpg'

const menuCard = [
        {
            id: 1,
            img: slid1,
        },
        {
            id: 2,
            img: slid2,
        }
    ]

export default function Slid() {
  return (
    <div className="bg-black">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={3}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 1 },
        }}
      >
        {menuCard.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="text-center relative">
              <img
                src={item.img}
                className="mx-auto"
              />
            </div>
           <div className=" w-[100%] flex justify-center mt-4">
             <button className="text-white bg-red-700 w-[550px]  py-1.5 rounded">REORDER</button>
           </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
