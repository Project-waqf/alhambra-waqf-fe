import React, { useState } from "react";
import format from "../../../helpers/formatRupiah";
import Typography from "../../Typography/Typography";

export const PaymentDetailForm = ({ valueWakaf, wakafById, name, labelMerchant, imgMerchant }) => {
  return (
    <div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5 md:text-base  text-neutral-40">Nama Donatur</label>
        <input placeholder="" disabled className="input-text" value={name} />
      </div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5 md:text-base  text-neutral-40">Program</label>
        <input
          placeholder=""
          disabled
          className="input-text break-all capitalize"
          value={wakafById?.title}
        />
      </div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5 md:text-base  text-neutral-40">Metode Pembayaran</label>
        <button className="flex items-center gap-2 outline-none p-2 rounded-xl border-solid border-1 border-[#c9c9c9] ">
          <div className="h-[2.5rem] w-[2.5rem]">
            <img
              src={imgMerchant}
              alt="logo-merchant"
              className="bg-no-repeat w-full h-full object-contain"
            />
          </div>
          <Typography color="neutral-60" variant="body3">
            {labelMerchant}
          </Typography>
        </button>
      </div>
      <div className="group-input pb-5">
        <label className="text-neutral-40 text-sm md:text-base pb-1">
          Nominal wakaf yang dibayar
        </label>
        <input disabled value={format(valueWakaf)} className="input-nominal" />
      </div>
    </div>
  );
};
