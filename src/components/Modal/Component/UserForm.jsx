import React, { useState } from "react";
import Typography from "../../Typography/Typography";
// import CheckBox from "../../Checkbox";

import Checkbox from "antd/es/checkbox/Checkbox";
import "../Modal.scss";

export const UserForm = ({ updateFields, register, errors }) => {
  const [hideName, setHideName] = useState(false);
  const [input, setInput] = useState("");

  const inputHandler = (e) => {
    const data = e.target.value;
    setInput(data);
    updateFields({ doa: data });
  };
  const maxLength = 80;
  const remainingCharacters = input.length;

  const onChangeCheckbox = (e) => {
    const isChecked = e.target.checked;
    setHideName(isChecked);
    if (isChecked) {
      updateFields({ name: "Hamba Allah" });
    } else {
      updateFields({ name: "" });
    }
  };

  return (
    <div className="pt-4">
      <div className="group-input pb-6">
        <label className=" text-lg text-text01 pb-1">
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
        <Checkbox onChange={onChangeCheckbox} checked={hideName} className="pt-2">
          <Typography type="text" color="text03" variant="normal">
            Sembunyikan nama saya (Hamba Allah)
          </Typography>
        </Checkbox>
        {/* <div className="flex gap-2 pt-3">
          <CheckBox
            id="checkBox"
            className="flex w-[18px] h-[18px] rounded-md"
            onChange={onChangeCheckbox}
            {...register("name")}
          />
          <label htmlFor="checkBox" className="text-xs text-text03 text-center">
            Sembunyikan nama saya (Hamba Allah)
          </label>
        </div> */}
      </div>

      <div className="group-input pb-6">
        <label className=" text-lg text-text01 pb-1">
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
      <div className="group-input">
        <label className="text-lg text-text01 pb-1">
          Tulis Doa atau dukungan <span className="text-text03">(Optional)</span>
        </label>
        <textarea
          maxLength={maxLength}
          typeof="text"
          placeholder="Tuliskan sesuatu..."
          className="input-textArea"
          // value={input}
          onChange={() => inputHandler()}
          {...register("doa", {
            maxLength: {
              value: 80,
              message: "Masukkan minimal 80 karakter",
            },
          })}
        />
        {errors?.doa?.message && <p className="text-red-700 text-xs">{errors.doa.message}</p>}
        <Typography className="flex justify-end">
          {remainingCharacters}/{maxLength}
        </Typography>
      </div>
      <Checkbox checked={true} className="pb-4 pt-3">
        <Typography type="text" color="text03" variant="normal">
          Saya menyetujui syarat dan ketentuan yang berlaku
        </Typography>
      </Checkbox>
      {/* <div className="flex gap-2">
        <CheckBox
          id="checkBoxID"
          className="flex w-[18px] h-[18px] rounded-md"
          onChange={() => setChecked(!checked)}
          checked={!checked}
        />
        <label htmlFor="checkBoxID" className="text-xs text-text03 text-center">
          Saya menyetujui syarat dan ketentuan yang berlaku
        </label>
      </div> */}
    </div>
  );
};
