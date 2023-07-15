import React, { useState } from "react";
import format from "../../../helpers/formatRupiah";

export const PaymentDetailForm = ({ valueWakaf, wakafById, watchValueName }) => {
  return (
    <div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5 md:text-lg text-text03">Nama Donatur</label>
        <input placeholder="" disabled className="input-text" value={watchValueName} />
      </div>
      <div className="group-input pb-4">
        <label className="text-xs leading-5 md:text-lg text-text03">Program</label>
        <input placeholder="" disabled className="input-text break-all" value={wakafById?.title} />
      </div>
      <div className="group-input pb-5">
        <label className="text-text01 text-sm md:text-lg pb-1"> Nominal wakaf yang dibayar</label>
        <input disabled value={format(valueWakaf)} className="input-nominal" />
      </div>
    </div>
  );
};
