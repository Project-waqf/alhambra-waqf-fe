import React from "react";
import "./Spinner.scss";
import clsx from "clsx";
const Spinner = ({ className, ...rest }) => {
  return (
    <div
      {...rest}
      className={clsx({
        ["spinner"]: true,
      })}
    />
  );
};

export default Spinner;
