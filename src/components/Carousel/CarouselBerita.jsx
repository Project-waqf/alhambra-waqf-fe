// @ts-nocheck
import React, { useState } from "react";
import "keen-slider/keen-slider.min.css";
import "../Carousel/Carousel.scss";
import Typography from "../Typography/Typography";
import useNewsSingle from "../../api/news";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import Skeleton from "../Skeleton";

export const CarouselBerita = () => {
  const { newsSingle, newsLoading } = useNewsSingle();
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const settings = {
    dots: true,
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
      <Slider {...settings} className="relative md:w-full">
        {newsLoading ? (
          <Skeleton
            width="70rem"
            height={isMobile ? "10rem" : "25rem"}
            className="max-w-[100%] aspect-[16/7] mb-8"
          />
        ) : (
          newsSingle?.slice(0, 5)?.map((item, i) => {
            return (
              <div className="sliderBerita" key={i}>
                <img
                  src={item?.picture}
                  alt={"wakaf-photo" + i}
                  className="object-cover object-top max-w-[100%] aspect-[16/7] rounded md:rounded-xl"
                />
                <div className="title-news md:top-[-3rem] top-[-2.5rem] backdrop-blur-sm md:p-4 p-3">
                  <Typography
                    color="white"
                    variant="h5"
                    type="normal"
                    className="capitalize multiline-ellipsis-one text-xs"
                  >
                    {item?.title}
                  </Typography>
                </div>
              </div>
            );
          })
        )}
      </Slider>
    </>
  );
};
