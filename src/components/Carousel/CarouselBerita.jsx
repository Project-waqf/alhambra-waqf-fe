// @ts-nocheck
import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import imgSlider from "../../data/carousel";
import "keen-slider/keen-slider.min.css";
import "../Carousel/Carousel.scss";
import Typography from "../Typography/Typography";
import useNewsSingle from "../../api/news";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useMediaQuery } from "react-responsive";
export const CarouselBerita = () => {
  const { newsSingle, newsLoading } = useNewsSingle();
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2500,
    arrows: false,
    cssEase: "linear",
    pauseOnHover: true,
  };

  return (
    <>
      <Slider {...settings} className="relative w-[23rem] md:w-full">
        {newsSingle?.slice(0, 5)?.map((item, i) => {
          return (
            <div className="sliderBerita">
              <img
                src={item?.picture}
                alt={"wakaf-photo" + i}
                className="object-cover h-full w-full"
              />
              <div className="title-news backdrop-blur-sm">
                <Typography
                  color="white"
                  variant="h5"
                  type="normal"
                  className="p-4 capitalize multilineEllipsis"
                >
                  {item?.title}
                </Typography>
              </div>
            </div>
          );
        })}
      </Slider>
    </>
  );
};
