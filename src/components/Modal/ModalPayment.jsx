import React, { useEffect, useState, useRef } from "react";
import { Modal } from "antd";
import { PaymentTotalForm } from "./Component/PaymentTotalForm";
import { UserForm } from "./Component/UserForm";
import { PaymentDetailForm } from "./Component/PaymentDetailForm";
import { useMuliStepForm } from "./useMuliStepForm";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { apiRequest } from "../../api/apiRequest";
import { HOST, CLIENT_KEY, SNAP_URL } from "../../strings";
import { useWakafById } from "../../api/wakafSingle";
import format from "../../helpers/formatRupiah";
import "./Modal.scss";
import Spinner from "../Spinner";

const INITIAL_DATA = {
  name: "",
  doa: "",
  email: "",
};

export const ModalPayment = ({ isModalOpen, handleOk, handleCancel }) => {
  let { id_wakaf } = useParams();
  const [data, setData] = useState(INITIAL_DATA);
  const [valueWakaf, setValueWakaf] = useState(5000);
  const [loading, setLoading] = useState(false);
  const { data: wakadById, error } = useWakafById(id_wakaf);
  const methods = useForm();
  const titleModal = ["", "Lengkapi Data Berikut", "Detail Pembayaran"];
  const inputRef = useRef(null);

  const isLessThanValue = valueWakaf < 5000;
  const {
    handleSubmit,
    register,
    reset,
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
  const onChangeValueWakaf = (e) => {
    const newValue = e.target.value.replace(/[^0-9]/g, "");
    setValueWakaf(newValue);
    setValue("valueWakaf", newValue); // Update the form value
  };
  const newValueWakaf = parseInt(valueWakaf);
  Window.prototype.snap = null;

  useEffect(() => {
    const snapSrcURL = `${SNAP_URL}`;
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
    if (!isLastStep) return next();
    const body = {
      email: methods.getValues("email"),
      name: methods.getValues("name"),
      doa: methods.getValues("doa"),
      gross_amount: newValueWakaf,
      id_wakaf: wakadById.id,
    };
    setLoading(true);
    await apiRequest(`${HOST}/wakaf/pay`, "post", body)
      .then((res) => {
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
        // reset();
        // handleCancel();
      })
      .catch((err) => {
        console.log(err.response);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const watchValueName = watch("name", "");
  const watchValueDoa = watch("doa", "");

  const { currentIndex, step, isFirstStep, back, next, isLastStep } = useMuliStepForm([
    <PaymentTotalForm
      {...data}
      onChangeBtn={onChangeBtn}
      valueWakaf={newValueWakaf}
      onChangeValueWakaf={onChangeValueWakaf}
      inputRef={inputRef}
      register={register}
      errors={errors}
    />,
    <UserForm
      {...data}
      updateFields={updateFields}
      register={register}
      errors={errors}
      watchValueDoa={watchValueDoa}
    />,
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
          <div className="flex gap-4">
            {!isFirstStep && (
              <button type="button" onClick={back} className="button-back w-full">
                Kembali
              </button>
            )}
            <button
              onClick={handleSubmit(onCheckout)}
              className="button-payment flex justify-center items-center  w-full"
              disabled={isLastStep ? loading : isLessThanValue}
            >
              {loading ? isLastStep ? <Spinner /> : null : null}
              <p className="ml-2">{isLastStep ? "Bayar Sekarang" : "Selanjutnya"}</p>
            </button>
          </div>
        }
        title={titleModal[currentIndex]}
        open={isModalOpen}
        onCancel={handleCancel}
        centered
      >
        <form>{step}</form>
      </Modal>
    </>
  );
};
