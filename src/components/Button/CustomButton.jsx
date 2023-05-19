import React from "react";
import clsx from "clsx";
const Button = ({ id, label, onClick, onSubmit, color, size, disabled, type }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(
        `rounded-[8px] font-normal text-sm cursor-pointer ${
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        }`,
        {
          "bg-btnColor border-none text-whiteBg hover:text-whiteBg hover:border-btnColor hover:bg-btnHover disabled:bg-disable ":
            color === "orange",
          "border border-btnColor outline-none bg-white text-btnColor": color === "orangeBorder",
          "border-none bg-white text-btnColor": color === "whiteOrange",
          "border-primary-100 bg-white text-primary-100": color === "primaryBorder",
        },
        {
          "w-full py-3 px-4": size === "full",
          "w-fit py-3 px-4": size === "fit",
          "w-96 py-3 px-4": size === "large",
          "w-80 py-3 px-4": size === "semiLarge",
          "w-[230px] py-3": size === "normal",
          "w-40 py-3 px-4": size === "base",
        },
      )}
      id={id}
      onClick={onClick}
      onSubmit={onSubmit}
    >
      {label}
    </button>
  );
};

export default Button;
