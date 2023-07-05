import React from "react";
import clsx from "clsx";

export default function Typography({ children, color, variant, type, className }) {
  return (
    <p
      className={clsx(
        {
          "text-white": color === "white",
          "text-primary-90": color === "primary-90",
          "text-primary-80": color === "primary-80",
          "text-primary-70": color === "primary-70",
          "text-primary-60": color === "primary-60",
          "text-neutral-80": color === "neutral-80",
          "text-neutral-90": color === "neutral-90",
          "text-text01": color === "text01",
          "text-text02": color === "text02",
          "text-text03": color === "text03",
          "text-subText": color === "subText",
          "text-btnColor": color === "btnColor",
        },
        {
          "text-[52px] leading-[64px]": variant === "h1",
          "text-2xl leading-[32px] md:text-5xl md:leading-[52px]": variant === "h2",
          "text-xl leading-7 md:text-[32px] md:leading-9": variant === "h3",
          "text-2xl leading-7": variant === "h4",
          "text-xs leading-5 md:text-xl md:leading-6": variant === "h5",
          "text-lg leading-7": variant === "body1",
          "text-xs leading-5 md:text-base md:leading-6": variant === "body2",
          "text-xs md:text-sm md:leading-5": variant === "body3",
          "text-lg leading-6": variant === " btnL",
          "text-sm leading-4": variant === "btnS",
          "text-xs leading-4": variant === "btnXS",
          "text-[10px] md:text-xs md:leading-5": variant === "text",
        },
        {
          "font-normal": type === "normal",
          "font-medium": type === "medium",
          "font-semibold": type === "semibold",
          "font-bold": type === "bold",
          "font-extrabold": type === "extrabold",
        },
        className,
      )}
    >
      {children}
    </p>
  );
}
