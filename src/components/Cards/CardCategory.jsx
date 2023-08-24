import React from "react";
import Typography from "../Typography/Typography";

const CardCategory = ({ icon, title, category, filterItem, isActive }) => {
  return (
    <div
      className={
        isActive
          ? "h-32 w-[8.9rem] p-4 md:py-5 md:px-6 md:w-[15rem] md:h-[14rem] cardContainer"
          : "h-32 w-[8.9rem]  p-4 md:py-5 md:px-6 md:w-[15rem] md:h-[14rem] cardContainer shadowCards"
      }
      onClick={() => filterItem(category)}
    >
      <div className="flex flex-col justify-between">
        <div className="items-center flex justify-center">
          <img
            alt="icon-category"
            src={icon}
            className="w-12 h-12 md:w-[3.5rem] md:h-[3.5rem] p-2 rounded-full bg-primary-40"
          />
        </div>
        <div className="pt-2 md:pt-5">
          <Typography
            className="text-xs leading-5 flex justify-center items-center text-center "
            variant="body2"
            type="medium"
            color="neutral-60"
          >
            {title}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default CardCategory;
