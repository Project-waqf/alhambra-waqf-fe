import React, { useState, forwardRef } from "react";
import clsx from "clsx";
import "./Checkbox.scss";

const CheckBox = forwardRef(
  ({ className, activeBackground = "orange", checked, onChange, ...restProps }, ref) => {
    const [isChecked, setChecked] = useState(checked || false);

    const changeCheckedHandler = (e) => {
      setChecked(!isChecked);
      onChange && onChange(e);
    };

    return (
      <label className={clsx("container-checkbox", className)}>
        <input
          {...restProps}
          checked={isChecked}
          onChange={changeCheckedHandler}
          className="input"
          type="checkbox"
          ref={ref}
        />
        <svg
          className={clsx({
            ["check"]: true,
            ["blue"]: activeBackground === "blue",
            ["orange"]: activeBackground === "orange",
          })}
          height="24"
          width="24"
          viewBox="0 0 24 24"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </label>
    );
  },
);

export default CheckBox;
