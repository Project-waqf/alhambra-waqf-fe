import React from "react";
import Typography from "../Typography/Typography";
const CardIcon = ({ icon, text, jumlah }) => {
  return (
    <div className=" w-[6.5rem] p-3 md:p-4 md:min-w-[15rem] md:h-full rounded-xl shadowCards">
      <div className="flex flex-col justify-center items-center ">
        <div className="h-full">
          <img src={icon} alt="icon" className="h-[1.5rem] w-[1.5rem] md:h-auto md:w-auto" />
        </div>
        <div className="text-center align-bottom pt-3 md:pt-4">
          <p className="text-[10px] leading-5 md:text-base text-primary-40">{jumlah}</p>
          <p className="text-[10px] leading-5  md:text-base md:pt-2 text-neutral-50">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default CardIcon;
