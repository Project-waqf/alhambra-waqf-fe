import React from "react";
import Typography from "../Typography/Typography";
import { CardSimples } from "../Cards/Styled";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const CategorySlider = ({ data, filterItem }) => {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Slider {...settings} className="flex">
      {data?.map((item) => {
        return (
          <CardSimples
            bg="white"
            height="11rem"
            width="12rem"
            br="12px"
            className="flex items-center justify-center shadow-custom cursor-pointer"
            onClick={() => filterItem(item?.category)}
          >
            <div className="items-center flex justify-center">
              <img
                src={item?.icon}
                className="w-[3.5rem] h-[3.5rem] p-2 rounded-full bg-primary-90"
              />
            </div>
            <div className="pt-5">
              <Typography
                className="flex justify-center items-center text-center w-16 md:text-base"
                variant="h5"
                type="medium"
                color="navy"
              >
                {item?.title}
              </Typography>
            </div>
          </CardSimples>
        );
      })}
    </Slider>
  );
};

export default CategorySlider;
