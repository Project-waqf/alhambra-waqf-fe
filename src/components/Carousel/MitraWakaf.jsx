import React, { useState, useEffect } from "react";
import useMitra from "../../api/mitraWakaf";
import { useMediaQuery } from "react-responsive";
import { usePausableAutoplay } from "../../lib/keen-slider/usePausableAutoplay";
import { ResizePlugin } from "../../lib/keen-slider/ResizePlugin";
import "keen-slider/keen-slider.min.css";
import useWasInViewPort from "../../helpers/useWasInViewPort";
import { useKeenSlider } from "keen-slider/react";
import Typography from "../Typography";
import "./MitraWakaf.scss";
export const MitraWakaf = ({ className }) => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const { data: mitraWakaf } = useMitra();
  const [isSliderLoaded, setIsSliderLoaded] = useState(false);
  const [wasInViewPort, containerRef] = useWasInViewPort();
  const [sliderRef, slider] = useKeenSlider(
    {
      initial: 0,
      loop: true,
      mode: "free-snap",
      drag: false,
      slides: {
        perView: () => {
          let slidesPerView = Number(slider.current?.container.clientWidth / 216);
          slidesPerView = Math.floor(slidesPerView || 0);
          slidesPerView = Math.max(slidesPerView, 2);
          return slidesPerView;
        },
        spacing: 32,
      },
      created: () => {
        setIsSliderLoaded(true);
      },
    },
    [ResizePlugin],
  );

  const [setPause] = usePausableAutoplay(slider.current, {
    interval: 3000,
    pauseInitially: true,
  });

  useEffect(() => {
    if (wasInViewPort && isSliderLoaded) {
      setPause(false);
    }
  }, [isSliderLoaded, wasInViewPort]);

  return (
    <>
      <section className="bg-whiteBg py-6 md:py-[6rem]" ref={containerRef}>
        <div className={className}>
          <div className="sliderContainer">
            <Typography variant="h3" color="navy" type="bold" className="text-xl leading-7">
              Mitra Wakaf Al Hambra
            </Typography>

            <div ref={sliderRef} className="keen-slider sliderMitra mt-8">
              {mitraWakaf?.map((pro, i) => (
                <a key={pro.link} href={pro.link} target="_blank" rel="noopener noreferrer">
                  <div className="keen-slider__slide slide">
                    <img
                      src={pro.picture}
                      alt={"Press Logo " + i}
                      loading="lazy"
                      width={150}
                      height={150}
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
