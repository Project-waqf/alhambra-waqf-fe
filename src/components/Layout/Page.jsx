import React from "react";
import "./Layout.scss";
import clsx from "clsx";
const Page = ({ className, children, rest }) => {
  return (
    <div {...rest} className={(clsx(className), "page")}>
      {children}
    </div>
  );
};

export default Page;
