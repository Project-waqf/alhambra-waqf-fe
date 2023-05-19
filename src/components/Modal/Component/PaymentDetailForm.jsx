import React, { useState } from "react";
import Typography from "../../Typography/Typography";
import format from "../../../helpers/formatRupiah";

export const PaymentDetailForm = ({ valueWakaf, wakafById }) => {
  return (
    <div>
      <div className="group-input pb-4">
        <label className="label-input">Nama Donatur</label>
        <input placeholder="" disabled className="input-text" />
      </div>
      <div className="group-input pb-4">
        <label className=" label-input">Program</label>
        <input placeholder="" disabled className="input-text break-all" value={wakafById?.title} />
      </div>
      <div className="group-input pb-4">
        <label className=" label-input">Waktu Transaksi</label>
        <input placeholder="" disabled className="input-text" />
      </div>

      <Typography color="text01" type="normal" variant="body1" className="pb-1">
        Nominal wakaf yang dibayar
      </Typography>
      <div className="btn-nominal">
        <Typography color="primary-90" type="medium" variant="h5">
          {format(valueWakaf)}
        </Typography>
        {/* <button
          className=" border-none outline-none bg-transparent cursor-pointer"
          onClick={onCopyNoRekening}
        >
          <span className="text-text02">
            <MdContentCopy size={20} />
          </span>
        </button> */}
      </div>
      <Typography color="text03" type="normal" variant="body3" className="pt-2 pb-4">
        Bayar wakaf anda sebelum <b>25 February 2023 23:32 WIB </b>atau donasi Anda otomatis
        dibatalkan oleh sistem.
      </Typography>
    </div>
  );
};
