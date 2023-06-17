import React from "react";
import { CardSimples } from "./Styled";
import Typography from "../Typography/Typography";
const CardAssetWakaf = ({ data }) => {
  return (
    <>
      {data?.map((item, idx) => {
        return (
          <CardSimples
            bg="white"
            height="29rem"
            width="33rem"
            br="12px"
            className="shadow-custom max-h-[30rem]"
          >
            <img
              src="https://ik.imagekit.io/tvlk/blog/2020/04/Masjid-Raya-Medan-Wikipedia.jpg"
              alt="asset-wakaf"
              className="object-cover rounded-lg h-[20rem] w-full"
            />
            <div className="">
              <Typography color="text01" variant="body1" type="medium" className="capitalize py-1">
                {item?.name}
              </Typography>
              <Typography variant="body3" color="neutral-90">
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
