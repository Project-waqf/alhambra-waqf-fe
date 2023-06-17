import Typography from "../../Typography/Typography";
import React, { useEffect, useState } from "react";
import { Progress } from "antd";
import { Radio, Row } from "antd";
import { useWakafById } from "../../../api/wakafSingle";
import { useParams } from "react-router-dom";
import format from "../../../helpers/formatRupiah";
import "../Modal.scss";

export const PaymentTotalForm = ({
  inputRef,
  onChangeBtn,
  valueWakaf,
  onChangeValueWakaf,
  register,
}) => {
  let { id_wakaf } = useParams();
  const { data: wakadById, error } = useWakafById(id_wakaf);

  const optionsWithButton = [
    {
      label: "Rp 5.000",
      value: 5000,
    },
    {
      label: "Rp 10.000",
      value: 10000,
    },
    {
      label: "Rp 50.000",
      value: 50000,
    },
    {
      label: "Rp 100.000",
      value: 100000,
    },
    {
      label: "Rp 500.000",
      value: 500000,
    },
    {
      label: "Rp 1.000.000",
      value: 1000000,
    },
    {
      label: "Rp 2.000.000",
      value: 2000000,
    },
    {
      label: "Maksimal",
      value: wakadById?.fund_target - wakadById?.collected,
    },
  ];
  const resultPercent = Math.round((valueWakaf / wakadById?.fund_target) * 100);

  const resultValue = wakadById?.collected + valueWakaf;
  console.log(valueWakaf);
  return (
    <>
      <div className="flex flex-row">
        <img src={wakadById?.picture} className="h-[6rem] w-[10rem] object-cover rounded-xl" />
        <div className="ml-5 flex flex-col justify-between">
          <Typography color="neutral-90">
            Kategori <span className="text-btnColor capitalize">Wakaf {wakadById?.category}</span>
          </Typography>
          <Typography type="semibold" variant="body1" color="text01" className="multiline-ellipsis">
            {wakadById?.title}
          </Typography>
        </div>
      </div>
      <div className="pt-4">
        <div className="between pb-2">
          <Typography color="neutral-90" type="normal" variant="body3">
            Terkumpul
          </Typography>
          <Typography color="neutral-90" type="normal" variant="body3">
            Dana Dibutuhkan
          </Typography>
        </div>
        <div className="between">
          <Typography color="primary-90" type="medium" variant="body2">
            {format(resultValue)}
          </Typography>
          <Typography color="text01" type="medium" variant="body2">
            {format(wakadById?.fund_target)}
          </Typography>
        </div>
        <Progress percent={resultPercent} strokeColor={"#3862A5"} showInfo={false} />
        <Typography className="flex justify-end">{wakadById?.due_date} Hari lagi</Typography>
      </div>
      <div className="pt-1">
        <Typography variant="body1" color="text01" type="medium" className="pb-3">
          Nominal Donasi
        </Typography>
        <Row>
          <Radio.Group
            options={optionsWithButton}
            onChange={onChangeBtn}
            value={valueWakaf}
            optionType="button"
            buttonStyle="solid"
            style={{ gap: 30 }}
          />
        </Row>
      </div>
      <div className="pt-4">
        <input
          ref={inputRef}
          onChange={onChangeValueWakaf}
          value={format(valueWakaf)}
          placeholder="Rp."
          className="input-pembayaran w-full"
          id="input-pembayaran"
          type="text"
          // {...register("valueWakaf", { required: true })}
        />
        <Typography color="primary-90" variant="normal" type="body1" className="italic">
          Minimal wakaf Rp 5.000
        </Typography>
      </div>
    </>
  );
};
