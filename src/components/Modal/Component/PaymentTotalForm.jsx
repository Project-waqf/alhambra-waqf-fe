import Typography from "../../Typography/Typography";
import React from "react";
import { Progress, Select } from "antd";
import { useWakafById } from "../../../api/wakafSingle";
import { useParams } from "react-router-dom";
import format from "../../../helpers/formatRupiah";
import OptionMerchant from "../../../data/OptionMerchant";
import "../Modal.scss";

const { Option } = Select;
export const PaymentTotalForm = ({
  inputRef,
  onChangeBtn,
  valueWakaf,
  onChangeValueWakaf,
  onChangeMerchant,
  selectRef,
  tax,
  selectedOption,
  wakadById,
}) => {
  const optionsWithButton = [
    {
      label: "Rp 50.000",
      value: 50000,
    },
    {
      label: "Rp 100.000",
      value: 100000,
    },
    {
      label: "Rp 250.000",
      value: 250000,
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
      label: "Rp 2.500.000",
      value: 2500000,
    },
    {
      label: "Rp 5.000.000",
      value: 5000000,
    },

    {
      label: "Maksimal",
      value: wakadById?.fund_target - wakadById?.collected,
    },
  ];
  const resultPercent = Math.round((valueWakaf / wakadById?.fund_target) * 100);
  const isLessThanValue = valueWakaf < 1 || NaN;
  const isMoreThanValue = wakadById?.fund_target < valueWakaf;

  return (
    <>
      <div className="flex flex-row pb-3">
        <img
          src={wakadById?.picture}
          className="h-[5rem] w-[8rem] md:h-[6rem]  md:w-[10rem] object-cover rounded-xl"
        />
        <div className=" ml-3 md:ml-5 flex flex-col">
          <Typography color="neutral-90" variant="body3" className="text-[10px] leading-5">
            Kategori <span className="text-btnColor capitalize">Wakaf {wakadById?.category}</span>
          </Typography>
          <div className="w-[8rem] md:w-[14rem]">
            <Typography
              type="semibold"
              variant="body1"
              color="text01"
              className="multiline-ellipsis capitalize pt-2 text-sm leading-6 break-words"
            >
              {wakadById?.title}
            </Typography>
          </div>
        </div>
      </div>
      <div className="scrollBar h-[23rem]">
        <div className="mr-2">
          <div className="between md:pb-2">
            <Typography
              color="text03"
              type="normal"
              variant="body3"
              className="text-[10px] leading-5"
            >
              Terkumpul
            </Typography>
            <Typography
              color="text03"
              type="normal"
              variant="body3"
              className="text-[10px] leading-5"
            >
              Dana Dibutuhkan
            </Typography>
          </div>
          <div className="between">
            <Typography color="primary-90" type="medium" variant="body2" className="text-sm">
              {format(valueWakaf)}
            </Typography>
            <Typography color="text01" type="medium" variant="body2" className="text-sm">
              {format(wakadById?.fund_target)}
            </Typography>
          </div>
          <Progress percent={resultPercent} strokeColor={"#3862A5"} showInfo={false} />
          <Typography color="text03" className="flex justify-end text-[10px] leading-5">
            {wakadById?.due_date} Hari lagi
          </Typography>
        </div>
        <div className="pb-6 pt-2 mr-2">
          <Typography variant="body1" color="text01" type="medium" className="pb-3 text-sm">
            Nominal Donasi
          </Typography>
          <div className="md:container-input grid grid-cols-3 gap-3">
            {optionsWithButton?.map((item, i) => (
              <label
                htmlFor={item.value}
                key={item.value + i}
                className={`btnRadio cursor-pointer sm:p-3 ${
                  valueWakaf === item.value ? "active" : ""
                } ${wakadById?.fund_target < item.value ? "disabled" : ""}`}
              >
                <input
                  id={item.value}
                  type="radio"
                  name="wakafAmount"
                  value={item.value}
                  checked={valueWakaf === item.value}
                  onChange={onChangeBtn}
                  className="hidden inputLabel "
                  disabled={wakadById?.fund_target < item.value}
                />
                {item.label}
              </label>
            ))}
          </div>
        </div>
        <div className="mr-2">
          <input
            ref={inputRef}
            onChange={onChangeValueWakaf}
            value={format(valueWakaf)}
            placeholder="Rp."
            className="input-text w-full"
            id="input-pembayaran"
            type="text"
          />
          {isLessThanValue && isMoreThanValue ? (
            <>
              <Typography
                variant="normal"
                type="text"
                className="text-[10px] text-red-700 leading-4"
              >
                Nominal harus diisi
              </Typography>
            </>
          ) : isLessThanValue ? (
            <Typography variant="normal" type="text" className="text-[10px] text-red-700 leading-4">
              Nominal harus diisi
            </Typography>
          ) : isMoreThanValue ? (
            <Typography variant="normal" type="text" className="text-[10px] text-red-700 leading-4">
              Maksimal wakaf {format(wakadById?.fund_target)}
            </Typography>
          ) : null}
        </div>
        <div className="pt-3 mr-2">
          <Typography variant="body1" color="text01" type="medium" className="pb-1 text-sm">
            Pilih Metode Pembayaran
          </Typography>
          <Select
            className="w-full flex items-center font-inter text-text03 text-sm "
            size="large"
            placeholder="Pilih Metode Pembayaran"
            onChange={onChangeMerchant}
            ref={selectRef}
            value={selectedOption}
          >
            {OptionMerchant.map((option) => (
              <Option
                key={option.value}
                value={option.value}
                // label={option.label}
                className="overflow-y-auto font-inter"
              >
                <div className="flex items-center font-inter">
                  <div className="bg-white flex justify-center h-[2.5rem] w-[2.5rem] mr-3">
                    <img
                      src={option.imageUrl}
                      alt={option.label}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {option.label}
                </div>
              </Option>
            ))}
          </Select>
          <div className="pt-4 flex flex-col">
            <Typography variant="body3" className="text-sm text-black" type="medium">
              Rincian Pembayaran
            </Typography>
            <div className="flex justify-between pt-3">
              <Typography variant="btnS" color="text01" type="normal" className="text-sm">
                Biaya Wakaf
              </Typography>
              <Typography variant="btnS" color="text01" type="normal" className="text-sm">
                {format(valueWakaf)}
              </Typography>
            </div>
            <div className="flex justify-between py-3">
              <Typography variant="btnS" color="text01" type="normal" className="text-sm">
                Biaya Penanganan
              </Typography>
              <Typography variant="btnS" color="text01" type="normal" className="text-sm">
                {format(tax)}
              </Typography>
            </div>
            <div className="lineDivider" />
            <div className="flex justify-between py-3">
              <Typography variant="body1" color="text01" type="medium" className="text-sm">
                Total Pembayaran
              </Typography>
              <Typography variant="body1" color="text01" type="medium" className="text-sm">
                {format(valueWakaf + tax)}
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
