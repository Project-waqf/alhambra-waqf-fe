// @ts-nocheck
import React, { useState, useEffect } from "react";
import useMitra from "../../api/mitraWakaf";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CardSimples } from "../Cards/Styled";
// const animation = { duration: 50000, easing: (t) => t };
export const MitraWakaf = () => {
  const { data: mitraWakaf } = useMitra();

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerPadding: "100px",
    pauseOnHover: true,
    arrows: false,
  };
  return (
    <>
      <Slider {...settings}>
        {mitraWakaf?.map((item) => {
          return (
            <div>
              <div
                // bg="white"
                // height="11rem"
                // width="11rem"
                // br="12px"
                className="p-6 rounded-md h-[12rem] w-[12rem] flex items-center justify-center cursor-pointer"
              >
                <a href={item.link} target="_blank" rel="noopener noreferrer">
                  <img
                    src={item.picture}
                    alt={item.name}
                    className="h-[11rem] w-[11rem] object-cover"
                  />
                </a>
              </div>
            </div>
          );
        })}
      </Slider>
    </>
  );
};
