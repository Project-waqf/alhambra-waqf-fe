import React, { useMemo } from "react";
import Typography from "../Typography/Typography";
import parser from "html-react-parser";
import ImageWithFallback from "../ImageWithFallback";
import { Link } from "react-router-dom";

const CardBeritaHome = ({ title, body, picture, id_news }) => {
  const outputText = useMemo(() => {
    const bodyNews = body || "";
    return parser(bodyNews);
  }, [body]);
  return (
    <Link
      to={`/berita-wakaf/${id_news}`}
      preventScrollReset={true}
      className="no-underline decoration-transparent"
    >
      <div className="">
        <div className="flex flex-row">
          <ImageWithFallback
            fallbackSrc="src\assets\Image.png"
            src={picture}
            className="object-cover rounded md:rounded-xl w-[5.5rem] h-[6.375rem] md:h-[7.8rem] md:w-[11rem]"
            alt="Foto Wakaf"
          />
          <div className="ml-3 w-full flex flex-col justify-between">
            <Typography
              color="text01"
              type="md:medium"
              variant="body2"
              className="text-xs leading-5 capitalize multiline-ellipsis"
            >
              {title}
            </Typography>
            <div className="py-3">
              <Typography
                className="leading-snug multiline-ellipsis text-[10px]"
                color="neutral-90"
                type="normal"
                variant="body3"
              >
                {outputText}
              </Typography>
            </div>
            <div className="flex items-endpt-1">
              <Typography
                className="text-[10px] leading-4 cursor-pointer items-center flex"
                color="btnColor"
                variant="body3"
              >
                Baca Selengkapnya
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CardBeritaHome;
