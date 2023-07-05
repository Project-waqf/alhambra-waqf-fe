import React, { useMemo } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import Typography from "../Typography/Typography";
import ImageWithFallback from "../ImageWithFallback";
import parser from "html-react-parser";
import { useMediaQuery } from "react-responsive";
const CardBeritaWakaf = ({ title, body, picture, created_at, id_news }) => {
  const outputText = useMemo(() => {
    const bodyNews = body || "";
    return parser(bodyNews);
  }, [body]);
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });

  return (
    <div className="flex">
      <div className="md:w-[40%]">
        <ImageWithFallback
          src={picture}
          className="object-cover rounded md:rounded-3xl md:w-full w-[5.3rem] h-[6.3rem] md:h-[14rem]"
          alt="Foto berita"
          fallbackSrc="src\assets\Image.png"
        />
      </div>
      <div className="ml-3 md:pl-9 md:w-[60%] flex flex-col justify-between">
        <div>
          <Link to={`/berita-wakaf/${id_news}`} className="no-underline decoration-transparent">
            <p className="pb-1 capitalize text-xs text-text01 leading-5">{title}</p>
          </Link>
          {!isMobile ? (
            <Typography className="pt-2" type="body3" color="neutral-80">
              {created_at}
            </Typography>
          ) : null}

          <Typography
            className="leading-snug pt-4 multiline-ellipsis-three text-[10px]"
            // variant="body3"
            color="neutral-90"
          >
            {outputText}
          </Typography>
        </div>
        <div className="fles justify-start">
          <Link to={`/berita-wakaf/${id_news}`} className="no-underline decoration-transparent">
            <Typography
              className="pt-4 cursor-pointer items-center flex text-[10px] left-4"
              color="btnColor"
              variant="body3"
            >
              Baca Selengkapnya
              {/* <IoIosArrowRoundForward size={30} className="pl-1" /> */}
            </Typography>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default CardBeritaWakaf;
