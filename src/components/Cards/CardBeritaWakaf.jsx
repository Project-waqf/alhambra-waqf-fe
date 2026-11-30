import React, { useMemo } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link, useNavigate, useParams } from "react-router-dom";
import Typography from "../Typography/Typography";
import ImageWithFallback from "../ImageWithFallback";
import parser from "html-react-parser";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import slugify from "slugify";

const CardBeritaWakaf = ({ title, body, picture, created_at, id_news }) => {
  const convertTitle = title.replace("-", "_");
  const slug = slugify(convertTitle);
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });

  const outputText = useMemo(() => {
    const bodyNews = body || "";
    return parser(bodyNews);
  }, [body]);

  return (
    <div className="grid grid-cols-2 md:flex">
      <div className="md:w-[40%]">
        <ImageWithFallback
          src={picture}
          className="object-cover max-w-[100%] rounded-lg md:rounded-xl aspect-video  object-center"
          alt="Foto-berita"
          fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
        />
      </div>
      <div className="ml-2 md:pl-9 md:w-[60%] flex flex-col justify-between">
        <div>
          <Link to={`/berita-wakaf/${slug}`} className="no-underline decoration-transparent">
            <p className="pb-1 capitalize md:text-base text-xs font-medium text-neutral-60 multiline-ellipsis h-8 md:h-auto ">
              {title}
            </p>
          </Link>
          {!isMobile ? (
            <Typography className="pt-2" variant="btnS" color="neutral-40">
              {created_at}
            </Typography>
          ) : null}
          <span className="text-[10px] md:text-justify md:text-sm break-words text-neutral-40 multiline-ellipsis md:multiline-ellipsis-three pt-1 md:pt-4 ">
            {outputText}
          </span>
        </div>
        <div className={`flex ${isMobile ? "justify-start" : "justify-end"}`}>
          <Link to={`/berita-wakaf/${slug}`} className="no-underline decoration-transparent">
            <a className="text-primary-40 md:text-sm pt-4 cursor-pointer items-center flex text-[10px] left-4">
              Baca Selengkapnya
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
};
export default CardBeritaWakaf;
