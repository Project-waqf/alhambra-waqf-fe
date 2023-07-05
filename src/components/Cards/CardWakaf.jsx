import React, { useState } from "react";
import { Progress } from "antd";
import { Link } from "react-router-dom";
import { CardSimples } from "./Styled";
import "../Cards/Card.scss";
import Button from "../Button";
import Typography from "../Typography/Typography";
import format from "../../helpers/formatRupiah";
import ImageWithFallback from "../ImageWithFallback";
const CardWakaf = ({ img, category, collected, fundTarget, title, due_date, id_wakaf }) => {
  const resultPercent = Math.round((collected / fundTarget) * 100);

  return (
    <Link
      to={`/kategori-wakaf/${id_wakaf}`}
      preventScrollReset={true}
      className="no-underline decoration-transparent"
    >
      <CardSimples
        className="capitalize shadow-custom"
        bg="white"
        height="auto"
        width="auto"
        br="12px"
      >
        <div className="flex flex-row md:flex-col">
          <ImageWithFallback
            src={img}
            fallbackSrc="src\assets\Image.png"
            className="object-cover rounded-xl w-[6rem] h-[7rem] md:h-[12rem] md:w-full"
            alt="Foto Wakaf"
          />
          <div className="flex flex-col ml-3">
            <div className="w-full md:pt-3">
              <Typography className="pb-1" color="btnColor" type="medium" variant="body3">
                {category}
              </Typography>
              <Link
                to={`/kategori-wakaf/${id_wakaf}`}
                preventScrollReset={true}
                className="no-underline decoration-transparent"
              >
                <Typography
                  className="leading-snug cursor-pointer multiline-ellipsis h-[2.5rem]"
                  type="semibold"
                  color="text01"
                  variant="body3"
                >
                  {title}
                </Typography>
              </Link>
            </div>
            <div className="w-full md:pt-3">
              <div className="flex justify-between">
                <Typography color="primary-90" type="normal" variant="body3">
                  {format(collected, { withDashPostfix: false })}
                </Typography>
                <Typography color="text01" type="normal" variant="body3">
                  {format(fundTarget)}
                </Typography>
              </div>
              <Progress percent={resultPercent} strokeColor={"#3862A5"} showInfo={false} />
              <div className="flex justify-between">
                <Typography color="neutral-90" type="normal" variant="body3">
                  Terkumpul
                </Typography>
                <Typography color="neutral-90" type="normal" variant="body3">
                  {due_date} Hari Lagi
                </Typography>
              </div>
            </div>
            <div className=" hidden md:flex justify-center pt-5">
              <Link to={`/kategori-wakaf/${id_wakaf}`} preventScrollReset={true}>
                <Button label="Wakaf Sekarang" color="orange" size="normal" />
              </Link>
            </div>
          </div>
        </div>
      </CardSimples>
    </Link>
  );
};

export default CardWakaf;
