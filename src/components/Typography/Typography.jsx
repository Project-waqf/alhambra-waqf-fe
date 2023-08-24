import React from "react";
import clsx from "clsx";

export default function Typography({ children, color, variant, type, className }) {
  return (
    <p
      className={clsx(
        {
          "text-white": color === "white",
          "text-primary-60": color === "primary-60",
          "text-primary-50": color === "primary-50",
          "text-primary-40": color === "primary-40",
          "text-primary-30": color === "primary-30",
          "text-primary-20": color === "primary-20",
          "text-primary-10": color === "primary-10",

          "text-neutral-10": color === "neutral-10",
          "text-neutral-20": color === "neutral-20",
          "text-neutral-30": color === "neutral-30",
          "text-neutral-40": color === "neutral-40",
          "text-neutral-50": color === "neutral-50",
          "text-neutral-60": color === "neutral-60",
          "text-text01": color === "text01",
          "text-text02": color === "text02",
          "text-text03": color === "text03",
          "text-subText": color === "subText",
          "text-btnColor": color === "btnColor",
        },
        {
          "text-[52px] leading-[64px]": variant === "h1",
          "md:text-5xl md:leading-[52px]": variant === "h2",
          "md:text-[32px] md:leading-9": variant === "h3",
          "md:text-2xl md:leading-7": variant === "h4",
          "md:text-xl md:leading-6": variant === "h5",
          "md:text-lg md:leading-7": variant === "body1",
          "md:text-base": variant === "body2",
          "md:text-sm md:leading-5": variant === "body3",
          "text-lg leading-6": variant === " btnL",
          "md:text-sm md:leading-4": variant === "btnS",
          "text-xs leading-4": variant === "btnXS",
          "text-[10px] leading-4": variant === "text",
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
