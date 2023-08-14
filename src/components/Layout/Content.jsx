import React from "react";
import "./Layout.scss";
import clsx from "clsx";

const Content = ({ className, ...rest }) => {
  return <div className="content" {...rest} />;
};

export default Content;
