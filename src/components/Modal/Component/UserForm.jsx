import React, { useState } from "react";
import { Checkbox } from "antd";
import Typography from "../../Typography/Typography";
import "../Modal.scss";

export const UserForm = ({ name, email, doa, updateFields, register, error }) => {
  const onChangeCheckbox = (e) => {
    e.target.checked;
  };

  return (
    <div className="pt-4">
      <div className="group-input">
        <label className=" text-lg text-text01 pb-1">
          Nama <span className="required-field"></span>
        </label>
        <input
          type="text"
          value={name}
          placeholder="Nama Lengkap"
          className="input-text"
          onChange={(e) => updateFields({ name: e.target.value })}
          register={register}
        />
        <p>{error.wakifName?.message}</p>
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
          value={email}
          placeholder="example@gmail.com"
          className="input-text"
          register={register}
          onChange={(e) => updateFields({ email: e.target.value })}
        />
        <p>{error.wakifName?.message}</p>
      </div>
      <div className="group-input pt-7">
        <label className="text-lg text-text01 pb-1">
          Tulis Doa atau dukungan <span className="text-text03">(Optional)</span>
        </label>
        <textarea
          typeof="text"
          value={doa}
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
