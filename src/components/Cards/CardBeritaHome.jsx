import React, { useMemo } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import Typography from "../Typography/Typography";
import parser from "html-react-parser";
import ImageWithFallback from "../ImageWithFallback";
const CardBeritaHome = ({ title, body, picture }) => {
  const outputText = useMemo(() => {
    const bodyNews = body || "";
    return parser(bodyNews);
  }, [body]);
  return (
    <div className="mb-4 flex flex-row gap-3">
      <ImageWithFallback
        fallbackSrc="src\assets\Image.png"
        src={picture}
        className="object-cover rounded md:rounded-xl w-[5.5rem] h-auto md:h-[9rem]"
        alt="Foto Wakaf"
      />

      <div className=" w-full flex flex-col justify-evenly">
        <Typography color="navy" type="medium" variant="body2" className="capitalize py">
          {title}
        </Typography>
        <div className="py-2">
          <Typography
            className="leading-snug multiline-ellipsis"
            color="neutral-90 text-[10px]"
            type="normal"
            variant="body3"
          >
            {outputText}
          </Typography>
        </div>
        <div className="">
          <Typography className="cursor-pointer items-center flex" color="btnColor" variant="body3">
            Baca Selengkapnya
            {/* <IoIosArrowRoundForward size={30} className="pl-2" /> */}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default CardBeritaHome;
