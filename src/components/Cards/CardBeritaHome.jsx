import React, { useMemo } from "react";
import Typography from "../Typography/Typography";
import parser from "html-react-parser";
import ImageWithFallback from "../ImageWithFallback";
import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import slugify from "slugify";

const CardBeritaHome = ({ title, body, picture, id_news }) => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const convertTitle = title.replace("-", "_");
  const slug = slugify(convertTitle);
  const outputText = useMemo(() => {
    const bodyNews = body || "";
    return parser(bodyNews);
  }, [body]);
  return (
    <React.Fragment>
      <Link
        to={`/berita-wakaf/${slug}`}
        preventScrollReset={true}
        className="no-underline decoration-transparent"
      >
        <div className="flex flex-row w-auto box-border">
          <div className=" flex justify-center">
            <ImageWithFallback
              fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
              src={picture}
              className="object-fill object-center rounded-lg md:rounded-xl md:aspect-[10/6] aspect-[12/8.5] max-w-[100%]"
              alt="Foto Wakaf"
            />
          </div>

          <div className="ml-3 flex flex-col justify-between">
            <div className="w-[13rem] md:w-[19rem] overflow-hidden">
              <Typography
                color="neutral-60"
                type="md:medium"
                variant="body2"
                className="text-xs leading-5 capitalize multiline-ellipsis break-words"
              >
                {title}
              </Typography>
              <Typography
                className="pt-3 leading-snug multiline-ellipsis text-[10px] break-words"
                color="neutral-30"
                type="normal"
                variant="body3"
              >
                {outputText}
              </Typography>
            </div>
            <div className="flex items-endpt-1">
              <Typography
                className="text-[10px] leading-4 cursor-pointer items-center flex"
                color="primary-40"
                variant="body3"
              >
                Baca Selengkapnya
              </Typography>
            </div>
          </div>
        </div>
      </Link>
    </React.Fragment>
  );
};

export default CardBeritaHome;
