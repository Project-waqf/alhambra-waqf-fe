import React, { useState } from "react";
import { Checkbox } from "antd";
import Typography from "../../Typography/Typography";
import "../Modal.scss";

export const UserForm = ({ updateFields, register, errors }) => {
  const [hideName, setHideName] = useState(false);
  const onChangeCheckbox = (e) => {
    const isChecked = e.target.checked;
    setHideName(isChecked);
    if (isChecked) {
      updateFields({ name: "" });
    } else {
      updateFields({ name: "Hamba Allah" });
    }
  };

  return (
    <div className="pt-4">
      <div className="group-input">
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

        {errors?.name?.message ? (
          <p className="text-red-700 text-sm">{errors.name.message}</p>
        ) : null}
      </div>
      <Checkbox onChange={onChangeCheckbox} className="pt-2">
        <Typography type="body3" color="text03" variant="normal">
          Sembunyikan nama saya (Hamba Allah)
        </Typography>
      </Checkbox>
      <div className="group-input">
        <label className=" text-lg text-text01 pb-1">
          Email <span className="required-field"></span>
        </label>
        <input
          type="email"
          // value={email}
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
        {errors?.email?.message ? (
          <p className="text-red-700 text-sm">{errors.email.message}</p>
        ) : null}
      </div>
      <div className="group-input pt-7">
        <label className="text-lg text-text01 pb-1">
          Tulis Doa atau dukungan <span className="text-text03">(Optional)</span>
        </label>
        <textarea
          typeof="text"
          // value={doa}
          placeholder="Tuliskan sesuatu..."
          className="input-textArea"
          onChange={(e) => updateFields({ doa: e.target.value })}
        />
        <Typography className="flex justify-end">0/80</Typography>
      </div>
      <Checkbox onChange={onChangeCheckbox} checked={true} className="pt-3 pb-2">
        <Typography type="body3" color="text03" variant="normal">
          Saya menyetujui syarat dan ketentuan yang berlaku
        </Typography>
      </Checkbox>
    </div>
  );
};
