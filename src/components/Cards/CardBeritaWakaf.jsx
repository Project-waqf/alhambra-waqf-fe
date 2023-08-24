import React, { useMemo } from "react";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link, useNavigate, useParams } from "react-router-dom";
import Typography from "../Typography/Typography";
import ImageWithFallback from "../ImageWithFallback";
import parser from "html-react-parser";
import { useMediaQuery } from "react-responsive";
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
    <div className="flex">
      <div className="md:w-[40%]">
        <ImageWithFallback
          src={picture}
          className="object-cover max-w-[100%] rounded-lg md:rounded-xl aspect-video object-center"
          alt="Foto-berita"
          fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
        />
      </div>
      <div className="ml-3 md:pl-9 md:w-[60%] flex flex-col justify-between">
        <div>
          <Link to={`/berita-wakaf/${slug}`} className="no-underline decoration-transparent">
            <p className="pb-1 capitalize md:text-base text-xs text-neutral-60 leading-5">
              {title}
            </p>
          </Link>
          {!isMobile ? (
            <Typography className="pt-2" variant="btnS" color="neutral-40">
              {created_at}
            </Typography>
          ) : null}
          <div className="w-[13rem] md:w-auto overflow-hidden">
            <Typography
              className="leading-snug pt-1 md:pt-4 multiline-ellipsis-three text-[10px] break-words"
              variant="body3"
              color="neutral-40"
            >
              {outputText}
            </Typography>
          </div>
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
