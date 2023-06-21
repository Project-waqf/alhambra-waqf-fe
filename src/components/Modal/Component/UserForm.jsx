import React, { useState } from "react";
import { Checkbox } from "antd";
import Typography from "../../Typography/Typography";
import "../Modal.scss";

export const UserForm = ({ updateFields, register, errors }) => {
  const [hideName, setHideName] = useState(false);
  const [characterCount, setCharacterCount] = useState(0);
  const onChangeCheckbox = (e) => {
    const isChecked = e.target.checked;
    setHideName(isChecked);
    if (isChecked) {
      updateFields({ name: "" });
    } else {
      updateFields({ name: "Hamba Allah" });
    }
  };

  const handleTextChange = (e) => {
    const input = e.target.value;
    setCharacterCount(input.length);
    console.log(setCharacterCount);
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
            // value={hid}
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
            placeholder="Hamba Allah"
            className="input-text"
            onChange={(e) => updateFields({ name: "Hamba Allah" })}
            disabled
          />
        )}

        {errors?.name?.message && <p className="text-red-700 text-sm">{errors.name.message}</p>}
        <Checkbox onChange={onChangeCheckbox} className="pt-2">
          <Typography type="text" color="text03" variant="normal">
            Sembunyikan nama saya (Hamba Allah)
          </Typography>
        </Checkbox>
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
        {errors?.email?.message && <p className="text-red-700 text-sm">{errors.email.message}</p>}
      </div>
      <div className="group-input">
        <label className="text-lg text-text01 pb-1">
          Tulis Doa atau dukungan <span className="text-text03">(Optional)</span>
        </label>
        <textarea
          typeof="text"
          placeholder="Tuliskan sesuatu..."
          className="input-textArea"
          onChange={(e) => {
            handleTextChange(e);
            updateFields({ doa: e.target.value });
          }}
          {...register("doa", {
            maxLength: {
              value: 80,
              message: "Masukkan minimal 80 karakter",
            },
          })}
        />
        {errors?.doa?.message && <p className="text-red-700 text-sm">{errors.doa.message}</p>}
        <Typography className="flex justify-end">{characterCount}/80</Typography>
      </div>
      <Checkbox onChange={onChangeCheckbox} className="pb-4 pt-3">
        <Typography type="text" color="text03" variant="normal">
          Saya menyetujui syarat dan ketentuan yang berlaku
        </Typography>
      </Checkbox>
    </div>
  );
};
