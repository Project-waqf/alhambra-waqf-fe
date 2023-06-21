import React, { useState } from "react";
import format from "../../../helpers/formatRupiah";

export const PaymentDetailForm = ({ valueWakaf, wakafById, watchValueName }) => {
  return (
    <div>
      <div className="group-input pb-4">
        <label className="label-input">Nama Donatur</label>
        <input placeholder="" disabled className="input-text" value={watchValueName} />
      </div>
      <div className="group-input pb-4">
        <label className="label-input">Program</label>
        <input placeholder="" disabled className="input-text break-all" value={wakafById?.title} />
      </div>

      <div className="group-input pb-5">
        <label className="text-text01 text-lg pb-1"> Nominal wakaf yang dibayar</label>
        <input disabled value={format(valueWakaf)} className="input-nominal" />
      </div>
    </div>
  );
};
