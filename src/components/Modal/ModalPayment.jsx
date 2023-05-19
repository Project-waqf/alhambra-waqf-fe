import React, { useEffect, useState } from "react";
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
import { userSchemaForm } from "../../schema/userFormSchema";
import { yupResolver } from "@hookform/resolvers/yup";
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
  const titleModal = ["", "Lengkapi Data Berikut", "Detail Pembayaran"];
  const [loading, setLoading] = useState(false);
  const { data: wakadById, error } = useWakafById(id_wakaf);
  const onChangeBtn = ({ target: { value } }) => {
    setValueWakaf(value);
  };

  const updateFields = (fields = INITIAL_DATA) => {
    setData((prev) => {
      return { ...prev, ...fields };
    });
  };
  const updateFieldsValue = () => {
    setValueWakaf((prev) => {
      return { ...prev };
    });
  };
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

  const onCheckout = async (e) => {
    setLoading(true);
    e.preventDefault();
    if (!isLastStep) return next();
    const body = {
      email: data.email,
      name: data.name,
      doa: data.doa,
      gross_amount: valueWakaf,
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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaForm),
  });
  const { currentIndex, step, isFirstStep, back, next, isLastStep } = useMuliStepForm([
    <PaymentTotalForm
      {...data}
      onChangeBtn={onChangeBtn}
      valueWakaf={valueWakaf}
      updateFields={updateFieldsValue}
      register={register}
      error={errors}
    />,
    <UserForm {...data} updateFields={updateFields} register={register} error={errors} />,
    <PaymentDetailForm {...data} valueWakaf={valueWakaf} wakafById={wakadById} />,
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
                onClick={onCheckout}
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
        <form onSubmit={handleSubmit}>{step}</form>
      </Modal>
    </>
  );
};
