import React from "react";
import { Progress } from "antd";
import { Link } from "react-router-dom";
import Button from "../Button";
import Typography from "../Typography/Typography";
import format from "../../helpers/formatRupiah";
import ImageWithFallback from "../ImageWithFallback";
import slugify from "slugify";
import "../Cards/Card.scss";

const CardWakaf = ({ img, category, collected, fundTarget, title, due_date, id_wakaf }) => {
  const resultPercent = Math.round((collected / fundTarget) * 100);

  const convertTitle = title.replace("-", "_");
  const slug = slugify(convertTitle);

  return (
    <React.Fragment>
      <Link
        to={`/kategori-wakaf/${slug}`}
        preventScrollReset={true}
        className="no-underline decoration-transparent"
      >
        <div className="cards flex flex-row md:flex-col gap-3 md:gap-0 shadowCards">
          <div className="flex justify-center items-center">
            <ImageWithFallback
              src={img}
              fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
              alt="Foto Wakaf"
              className=" max-w-[100%] sm:aspect-auto md:aspect-[9/6] aspect-[12/8.5] object-fill object-center rounded-lg md:rounded-xl"
            />
          </div>
          <div className="w-full flex flex-col justify-between ">
            <div>
              <Typography
                className="md:py-3 pb-2 capitalize text-[10px] leading-3"
                color="primary-40"
                type="medium"
              >
                {category}
              </Typography>
              <Link
                to={`/kategori-wakaf/${slug}`}
                preventScrollReset={true}
                className="no-underline decoration-transparent"
              >
                <div className="w-[11rem] md:w-full">
                  <Typography
                    className="text-xs cursor-pointer break-words multiline-ellipsis-one md:h-10 capitalize"
                    type="medium"
                    color="neutral-60"
                    variant="body3"
                  >
                    {title}
                  </Typography>
                </div>
              </Link>
            </div>
            <div className="md:py-3 pt-2">
              <div className="flex justify-between">
                <Typography
                  className="text-[10px] leading-3"
                  color="primary-40"
                  type="medium"
                  variant="body3"
                >
                  {format(collected, { withDashPostfix: false })}
                </Typography>
                <Typography
                  className="text-[10px] leading-3"
                  color="neutral-60"
                  type="normal"
                  variant="body3"
                >
                  {format(fundTarget)}
                </Typography>
              </div>
              <Progress
                percent={resultPercent}
                strokeColor="#224E9A"
                showInfo={false}
                size={"small"}
              />
              <div className="flex justify-between">
                <Typography
                  className="text-[10px] leading-3"
                  color="neutral-40"
                  type="normal"
                  variant="btnXS"
                >
                  Terkumpul
                </Typography>
                <Typography
                  className="text-[10px] leading-3"
                  color="neutral-40"
                  type="normal"
                  variant="btnXS"
                >
                  {due_date} Hari Lagi
                </Typography>
              </div>
            </div>
            <div className="hidden md:flex justify-center pt-1">
              <Link to={`/kategori-wakaf/${slug}`} preventScrollReset={true}>
                <Button label="Wakaf Sekarang" color="primary" size="medium" />
              </Link>
            </div>
          </div>
        </div>
      </Link>
    </React.Fragment>
  );
};

export default CardWakaf;
