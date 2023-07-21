import React from "react";
import "./Input.scss";
export const Input = ({
  id,
  placeholder,
  type,
  value,
  category,
  onChange,
  register,
  name,
  error,
  required,
}) => {
  return (
    <>
      <input
        className="input-text"
        type={type}
        defaultValue={value}
        id={id}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        {...(register
          ? register(name, {
              onChange: onChange,
            })
          : {})}
      />
      {error && <p className="break-words mt-1 text-xs font-normal text-red-500">{error}</p>}
    </>
  );
};
export default Input;
