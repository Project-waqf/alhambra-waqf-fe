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
import { useMedia } from "use-media";
export const CarouselBerita = () => {
  const { newsSingle, newsLoading } = useNewsSingle();
  const isMobile = useMedia({ maxWidth: "768px" });
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2500,
    arrows: false,
    cssEase: "linear",
  };

  return (
    <>
      <Slider {...settings} className="relative ">
        {newsSingle?.slice(0, 5)?.map((item, i) => {
          return (
            <div className="slider-berita">
              <img
                src={item?.picture}
                alt={"wakaf-photo" + i}
                className="object-cover h-full w-full rounded-xl"
              />
              <div className=" title-news backdrop-blur-sm">
                <Typography color="white" variant="h5" type="normal" className="p-4 capitalize ">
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
