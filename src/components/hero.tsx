import { Button } from "@base-ui/react";
import bg from "../img/bg-image.jpg";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./HeroSlider.css";

// import required modules
import { Pagination, Navigation } from "swiper/modules";
import "./HeroSlider.css";
export const Hero = () => {
  return (
    <div
      className="bg-[url('../img/bg-image.jpg')] bg-cover bg-center min-h-[988px] "
      style={{ backgroundImage: `url(${bg})` }}
    >
      <Swiper
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `
      <span class="${className}">
        ${String(index + 1).padStart(2, "0")}
      </span>
    `;
          },
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
        className="heroSwiper"
      >
        <SwiperSlide>
          <div className="pt-40 max-w-[1230px] mx-auto px-4 justify-between items-center py-4 gap-15 pt-5">
            <h1 className="font-bold text-[72px] leading-[130%] tracking-[0.01em] text-white">
              CREATE<span className="text-[#ff5a30]">X</span> <br />
              CONSTRUCTION
            </h1>
            <p className="font-normal text-[20px] leading-[150%] text-white max-w-[595px] pt-6">
              Cras ultrices leo vitae non viverra. Fringilla nisi quisque
              consequat, dignissim vitae proin ipsum sed. Pellentesque nec
              turpis purus eget pellentesque integer ipsum elementum felis.{" "}
            </p>
            <div className="pt-15 flex gap-6">
              <Button className="whitespace-nowrap ont-bold text-base tracking-[0.03em] uppercase text-white border border-white rounded px-10 w-[278px] h-[52px] flex items-center justify-center hover:bg-white hover:text-[#1e212c] transition duration-300">
                Learn more about us
              </Button>
              <Button className="whitespace-nowrap rounded px-10 w-[224px] h-[52px] font-bold text-base tracking-[0.03em] uppercase text-white bg-[#ff5a30] flex items-center justify-center hover:bg-[#e04a20] transition">
                SUBMIT REQUEST
              </Button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>Slide 2</SwiperSlide>
        <SwiperSlide>Slide 3</SwiperSlide>
        <SwiperSlide>Slide 4</SwiperSlide>
      </Swiper>
    </div>
  );
};
