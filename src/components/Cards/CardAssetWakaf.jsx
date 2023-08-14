import React from "react";
import { CardSimples } from "./Styled";
import Typography from "../Typography/Typography";
import ImageWithFallback from "../ImageWithFallback";
const CardAssetWakaf = ({ data }) => {
  return (
    <>
      {data?.map((item, idx) => {
        return (
          <CardSimples
            bg="white"
            height="auto"
            width="auto"
            br="12px"
            className="shadowCards"
            key={idx}
          >
            <ImageWithFallback
              src={item?.picture}
              fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
              alt="asset-wakaf"
              className="object-cover rounded-lg h-[11rem] md:h-[20rem] w-full"
            />
            <div className="">
              <Typography color="text01" variant="body1" type="medium" className="capitalize py-1">
                {item?.name}
              </Typography>
              <Typography variant="body3" color="neutral-90" className="break-words">
                {item?.detail}
              </Typography>
            </div>
          </CardSimples>
        );
      })}
    </>
  );
};

export default CardAssetWakaf;
