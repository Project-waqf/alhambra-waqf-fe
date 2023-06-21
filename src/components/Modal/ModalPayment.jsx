import React, { useEffect, useState, useRef } from "react";
import { Modal } from "antd";
import { PaymentTotalForm } from "./Component/PaymentTotalForm";
import { UserForm } from "./Component/UserForm";
import { PaymentDetailForm } from "./Component/PaymentDetailForm";
import { useMuliStepForm } from "./useMuliStepForm";
import { useForm, FormProvider } from "react-hook-form";
import { useParams } from "react-router-dom";
import { apiRequest } from "../../api/apiRequest";
import { HOST, CLIENT_KEY } from "../../strings";
import { useWakafById } from "../../api/wakafSingle";
import format from "../../helpers/formatRupiah";

import Button from "../Button";
import "./Modal.scss";
const INITIAL_DATA = {
  name: "",
  doa: "",
  email: "",
};

export const ModalPayment = ({ isModalOpen, handleOk, handleCancel }) => {
  let { id_wakaf } = useParams();
  const [data, setData] = useState(INITIAL_DATA);
  const [token, setToken] = useState("");
  const [valueWakaf, setValueWakaf] = useState(5000);
  const [loading, setLoading] = useState(false);
  const { data: wakadById, error } = useWakafById(id_wakaf);
  const methods = useForm();
  const titleModal = ["", "Lengkapi Data Berikut", "Detail Pembayaran"];
  const inputRef = useRef(null);
  const {
    handleSubmit,
    register,
    watch,
    setValue,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = format(valueWakaf);
    }
  }, [valueWakaf]);

  const onChangeBtn = ({ target: { value } }) => {
    setValueWakaf(value);
  };

  const updateFields = (fields = INITIAL_DATA) => {
    setData((prev) => {
      return { ...prev, ...fields };
    });
  };
  const onChangeValueWakaf = (event) => {
    const newValue = event.target.value.replace(/[^0-9]/g, "");
    setValueWakaf(newValue);
    setValue("valueWakaf", newValue); // Update the form value
  };
  const newValueWakaf = parseInt(valueWakaf);
  Window.prototype.snap = null;
  useEffect(() => {
    const snapSrcURL = "https://app.sandbox.midtrans.com/snap/snap.js";
    const midtransClientKey = `${CLIENT_KEY}`;
    const script = document.createElement("script");
    script.src = snapSrcURL;
    script.setAttribute("data-client-key", midtransClientKey);
    script.async = true;

    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const onCheckout = async (data) => {
    setLoading(true);
    if (!isLastStep) return next();
    const body = {
      email: data.email,
      name: data.name,
      doa: data.doa,
      gross_amount: newValueWakaf,
      id_wakaf: wakadById.id,
    };

    await apiRequest(`${HOST}/wakaf/pay`, "post", body)
      .then((res) => {
        setLoading(false);
        const snapToken = res.token;
        snap.pay(snapToken, {
          onSuccess: function (result) {
            console.log("success");
            console.log(result);
          },
          onPending: function (result) {
            console.log("pending");
            console.log(result);
          },
          onError: function (result) {
            console.log("error");
            console.log(result);
          },
          onClose: function () {
            console.log("customer closed the popup without finishing the payment");
          },
        });
      })
      .catch((err) => {
        console.log(err.response);
      });
  };

  const watchValueName = watch("name");
  const { currentIndex, step, isFirstStep, back, next, isLastStep } = useMuliStepForm([
    <PaymentTotalForm
      {...data}
      onChangeBtn={onChangeBtn}
      valueWakaf={newValueWakaf}
      onChangeValueWakaf={onChangeValueWakaf}
      inputRef={inputRef}
      register={register}
    />,
    <UserForm {...data} updateFields={updateFields} register={register} errors={errors} />,
    <PaymentDetailForm
      {...data}
      watchValueName={watchValueName}
      valueWakaf={newValueWakaf}
      wakafById={wakadById}
    />,
  ]);

  return (
    <>
      <Modal
        footer={
          <div className="flex justify-between">
            {!isFirstStep && (
              <Button
                type="button"
                label="Kembali"
                size="normal"
                color="orangeBorder"
                onClick={back}
              />
            )}
            <div>
              <Button
                type="submit"
                label={isLastStep ? "Bayar Sekarang" : "Selanjutnya"}
                size="normal"
                color="orange"
                onClick={handleSubmit(onCheckout)}
              />
            </div>
          </div>
        }
        title={titleModal[currentIndex]}
        open={isModalOpen}
        // onOk={onCheckout}
        onCancel={handleCancel}
        centered
      >
        <form onSubmit={onCheckout}>{step}</form>
      </Modal>
    </>
  );
};
