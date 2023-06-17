import clsx from "clsx";
import React from "react";
import "./Skeleton.scss";
const Skeleton = ({ className, height, width, style, ...restProps }) => {
  return (
    <div
      className={clsx("skeleton", className)}
      {...restProps}
      style={{ ...style, width, height }}
    />
  );
};

export default Skeleton;
