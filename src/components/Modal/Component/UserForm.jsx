import React, { useState } from "react";
import Typography from "../../Typography/Typography";
// import CheckBox from "../../Checkbox";
import { HiOutlineExternalLink } from "react-icons/hi";
import Checkbox from "antd/es/checkbox/Checkbox";
import "../Modal.scss";

export const UserForm = ({ updateFields, register, errors, watchValueDoa }) => {
  const [hideName, setHideName] = useState(false);
  const [count, setCount] = useState(0);

  const maxLength = 80;

  const onChangeCheckbox = (e) => {
    const isChecked = e.target.checked;
    setHideName(isChecked);
    if (isChecked) {
      updateFields({ name: "Hamba Allah" });
    } else {
      updateFields({ name: "" });
    }
  };

  const handleTextareaChange = (e) => {
    const value = e.target.value;

    setCount(value.length);
    updateFields({ doa: value });
  };
  console.log(count);
  return (
    <div className="pt-4">
      <div className="group-input pb-4 md:pb-6">
        <label className="text-xs leading-5 md:text-lg text-text01 pb-1">
          Nama <span className="required-field"></span>
        </label>
        {!hideName ? (
          <input
            type="text"
            placeholder="Nama Lengkap"
            className="input-text"
            onChange={(e) => updateFields({ name: e.target.value })}
            {...register("name", {
              required: "Nama harus diisi",
              minLength: {
                value: 3,
                message: "Masukkan minimal 3 karakter",
              },
            })}
          />
        ) : (
          <input
            type="text"
            value="Hamba Allah"
            placeholder=""
            className="input-text"
            onChange={(e) => updateFields({ name: "Hamba Allah" })}
          />
        )}

        {errors?.name?.message && (
          <p className="text-red-700 text-xs pb-1">{errors.name.message}</p>
        )}
        <Checkbox onChange={onChangeCheckbox} checked={hideName} className="md:pt-2">
          <Typography color="text03" variant="body3" className="text-[10px] leading-4">
            Sembunyikan nama saya (Hamba Allah)
          </Typography>
        </Checkbox>
      </div>

      <div className="group-input pb-4 md:pb-6">
        <label className="text-xs leading-5 md:text-lg text-text01 pb-1">
          Email <span className="required-field"></span>
        </label>
        <input
          type="email"
          placeholder="example@gmail.com"
          className="input-text"
          onChange={(e) => updateFields({ email: e.target.value })}
          {...register("email", {
            required: "Email harus diisi",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Masukkan email yang valid",
            },
          })}
        />
        {errors?.email?.message && <p className="text-red-700 text-xs">{errors.email.message}</p>}
      </div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5  md:text-lg text-text01 pb-1">
          Tulis Doa atau dukungan <span className="text-text03">(Optional)</span>
        </label>
        <textarea
          rows={8}
          type="text"
          name="doa"
          placeholder="Tuliskan sesuatu..."
          className="input-textArea"
          onChange={handleTextareaChange}
          {...register("doa", {
            maxLength: {
              value: maxLength,
              message: `Masukkan maksimal ${maxLength} karakter`,
            },
          })}
        />
        {errors?.doa?.message && <p className="text-red-700 text-xs">{errors.doa.message}</p>}
        <Typography className="flex justify-end">
          {count}/{maxLength}
        </Typography>
      </div>
      <div className="flex">
        <Checkbox onChange={(e) => e.target.checked} className="items-center">
          <Typography color="text03" variant="body3" className="text-[10px] leading-4sss">
            Saya menyetujui syarat dan ketentuan yang berlaku
          </Typography>
        </Checkbox>
        <span className=" cursor-pointer">
          <HiOutlineExternalLink color="#f98d3e" />
        </span>
      </div>
    </div>
  );
};
