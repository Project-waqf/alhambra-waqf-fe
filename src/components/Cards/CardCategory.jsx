import React from "react";
import Typography from "../Typography/Typography";
import { CardSimples } from "./Styled";

const CardCategory = ({ icon, title, category, filterItem, isActive }) => {
  return (
    <div
      className={
        isActive
          ? "h-[8rem] w-[8.8rem] p-4 md:py-5 md:px-6 md:w-[15rem] md:h-[14rem] card-container card-wrapper "
          : "h-[8rem] w-[8.8rem] p-4 md:py-5 md:px-6 md:w-[15rem] md:h-[14rem] card-container card-wrapper  shadow-custom "
      }
      onClick={() => filterItem(category)}
    >
      <div className="items-center flex justify-center">
        <img
          src={icon}
          className="w-12 h-12 md:w-[3.5rem] md:h-[3.5rem] p-2 rounded-full bg-primary-90"
        />
      </div>
      <div className=" pt-3 md:pt-5">
        <Typography
          className="flex justify-center items-center text-center w-16"
          variant="body2"
          type="medium"
          color="navy"
        >
          {title}
        </Typography>
      </div>
    </div>
  );
};

export default CardCategory;
