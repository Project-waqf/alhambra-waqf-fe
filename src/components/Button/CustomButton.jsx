import React from "react";
import clsx from "clsx";
const Button = ({ className, id, label, onClick, onSubmit, color, size, disabled, type }) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(
        ` rounded-lg cursor-pointer ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`,
        {
          "bg-btnColor border-none text-whiteBg hover:text-whiteBg hover:border-btnColor hover:bg-btnHover disabled:bg-disable ":
            color === "orange",
          " bg-primary-40 outline-none border-none text-whiteBg hover:bg-primary-60 disabled:bg-primary-30":
            color === "primary",
          "border border-btnColor outline-none bg-white text-btnColor": color === "orangeBorder",
          "border-none bg-white text-btnColor": color === "whiteOrange",
          "border-primary-100 bg-white text-primary-100": color === "primaryBorder",
        },
        {
          "py-4 px-9 md:py-4 md:px-20": size === "large",
          "py-3 px-6 md:py-3 md:px-[3rem]": size === "medium",
          "py-4 px-10": size === "small",
        },
        className,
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
