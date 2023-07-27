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
        <div>
          <div className="flex flex-row">
            <div className=" flex justify-center">
              <ImageWithFallback
                fallbackSrc="src\assets\Image.png"
                src={picture}
                className="object-cover rounded md:rounded-xl"
                alt="Foto Wakaf"
                width={isMobile ? 86 : 191}
                height={isMobile ? 102 : 125}
              />
            </div>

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
    </React.Fragment>
  );
};

export default CardBeritaHome;
