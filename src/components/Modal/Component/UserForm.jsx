import React, { useEffect, useState } from "react";
import Typography from "../../Typography/Typography";
import { HiOutlineExternalLink } from "react-icons/hi";
import Checkbox from "antd/es/checkbox/Checkbox";
import "../Modal.scss";

export const UserForm = ({
  isChecked,
  onChangeCheckbox,
  validationError,
  doa,
  handleTextareaChange,
  handleInputName,
  fullName,
  setEmail,
  email,
  countCharacter,
  setShowTermsAndCons,
}) => {
  const maxLength = 80;

  return (
    <div className="pt-3">
      <div className="group-input pb-4 md:pb-6">
        <label className="text-xs leading-5 md:text-lg text-text01 pb-1 required-field ">
          Nama
        </label>
        {!isChecked ? (
          <input
            name="fullname"
            type="text"
            placeholder="Nama"
            className="input-text"
            onChange={handleInputName}
            value={fullName}
            required
          />
        ) : (
          <input type="text" value={fullName} placeholder="" className="input-text" disabled />
        )}

        {/* {validationError && <p className="text-red-700 text-xs pb-1">Nama harus diisi</p>} */}
        <Checkbox onChange={onChangeCheckbox} checked={isChecked} className="md:pt-2">
          <Typography color="text03" variant="body3" className="text-[10px] leading-4">
            Sembunyikan nama saya (Hamba Allah)
          </Typography>
        </Checkbox>
      </div>

      <div className="group-input pb-4 md:pb-6">
        <label className="text-xs leading-5 md:text-lg text-text01 pb-1 required-field">
          Email
        </label>
        <input
          name="email"
          className="input-text"
          type="email"
          placeholder="example@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />
        {/* {validationError && <p className="text-red-700 text-xs pb-1">Email harus diisi</p>} */}
      </div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5  md:text-lg text-text01 pb-1 required-field">
          Tulis Doa atau dukungan
        </label>
        <textarea
          rows={8}
          type="text"
          name="message"
          placeholder="Tuliskan sesuatu..."
          className="input-textArea"
          onChange={handleTextareaChange}
          value={doa}
          required
        />
        {validationError ? <p className="text-red-700 text-xs">Maksimal 80 karakter</p> : null}
        <Typography className="flex justify-end">
          {countCharacter}/{maxLength}
        </Typography>
      </div>
      <div className="flex">
        <Checkbox onChange={(e) => e.target.checked} defaultChecked className="items-center">
          <Typography color="text03" variant="body3" className="text-[10px] leading-4sss">
            Saya menyetujui syarat dan ketentuan yang berlaku
          </Typography>
        </Checkbox>
        <span className="cursor-pointer" onClick={() => setShowTermsAndCons(true)}>
          <HiOutlineExternalLink color="#f98d3e" />
        </span>
      </div>
    </div>
  );
};
