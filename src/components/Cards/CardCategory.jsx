import React from "react";
import Typography from "../Typography/Typography";
import { CardSimples } from "./Styled";

const CardCategory = ({ icon, title, category, filterItem, isActive }) => {
  return (
    <CardSimples
      // activeTabKey={isActive}
      bg="white"
      height="14rem"
      width="15rem"
      br="12px"
      className={
        isActive
          ? " card-wrapper flex items-center justify-center cursor-pointer"
          : "card-wrapper flex items-center justify-center shadow-custom cursor-pointer"
      }
      onClick={() => filterItem(category)}
    >
      <div className="items-center flex justify-center">
        <img src={icon} className="w-[3.5rem] h-[3.5rem] p-2 rounded-full bg-primary-90" />
      </div>
      <div className="pt-5">
        <Typography
          className="flex justify-center items-center text-center w-16 md:text-base "
          variant="h5"
          type="medium"
          color="navy"
        >
          {title}
        </Typography>
      </div>
    </CardSimples>
  );
};

export default CardCategory;
