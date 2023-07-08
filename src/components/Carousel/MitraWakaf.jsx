import React, { useState, useEffect } from "react";
import useMitra from "../../api/mitraWakaf";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const MitraWakaf = () => {
  const { data: mitraWakaf } = useMitra();

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerPadding: "10px",
    pauseOnHover: true,
    arrows: false,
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
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
    ],
  };
  return (
    <>
      <Slider {...settings} className="">
        {mitraWakaf?.map((item, i) => {
          return (
            <div
              style={{ width: 100 }}
              className="p-6 rounded-md h-[12rem] w-[12rem] flex items-center justify-center cursor-pointer"
            >
              <a key={i} href={item.link} target="_blank" rel="noopener noreferrer">
                <img
                  src={item.picture}
                  alt={item.name}
                  className="h-[11rem] w-[11rem] object-cover rounded-md"
                />
              </a>
            </div>
          );
        })}
      </Slider>
    </>
  );
};
