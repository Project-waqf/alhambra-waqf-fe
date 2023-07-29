import React, { useEffect, useState, useRef, useCallback } from "react";
import { Modal } from "antd";
import { PaymentTotalForm } from "./Component/PaymentTotalForm";
import { UserForm } from "./Component/UserForm";
import { PaymentDetailForm } from "./Component/PaymentDetailForm";
import { useMuliStepForm } from "./useMuliStepForm";
import { useParams } from "react-router-dom";
import { apiRequest } from "../../api/apiRequest";
import { HOST, CLIENT_KEY, SNAP_URL } from "../../strings";
import { useWakafById } from "../../api/wakafSingle";
import format from "../../helpers/formatRupiah";
import "./Modal.scss";
import Spinner from "../Spinner";

export const ModalPayment = ({ isModalOpen, handleOk, handleCancel }) => {
  let { id_wakaf } = useParams();
  const titleModal = ["", "Lengkapi Data Berikut", "Detail Pembayaran"];
  const [valueWakaf, setValueWakaf] = useState(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [doa, setDoa] = useState("");

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data: wakadById } = useWakafById(id_wakaf);
  const inputRef = useRef(null);
  const [isChecked, setIsChecked] = useState(false);
  const [count, setCount] = useState(0);
  const [errorValue, setErrorValue] = useState("");

  const maxLength = 80;
  const isLessThanValue = valueWakaf < 1 || NaN;
  const doaMoreThanValue = count > maxLength;
  const isMoreThanValue = wakadById?.fund_target < valueWakaf;
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = format(valueWakaf);
    }
  }, [valueWakaf]);

  useEffect(() => {
    if (varTax === 0.02) {
      const fee = valueWakaf * 0.02;
      setPayment({ merchant: merchant, tax: parseInt(valueWakaf) + parseInt(fee) });
      setAdsPayment(fee);
    } else {
      setAdsPayment(varTax);
      setPayment({ merchant: merchant, tax: parseInt(varTax) });
    }
  }, [varTax, merchant, adsPayment, valueWakaf]);
  const onChangeBtn = ({ target: { value } }) => {
    setValueWakaf(value);
  };

  const reset = () => {
    setFullName("");
    setDoa("");
    setEmail("");
  };

  const handleTextareaChange = (e) => {
    const value = e.target.value;
    setCount(value.length);
    setDoa(value);
    if (value.length > maxLength) {
      setError(true);
      return;
    }
    setError(false);
  };
  const handleInputName = (e) => {
    // const value = e.target.value;
    // if (!isChecked) {
    //   setName(value);
    // }
    const value = e.target.value;
    setFullName(value);
  };

  const onChangeCheckbox = (e) => {
    const checked = e.target.checked;
    setIsChecked(checked);

    setFullName("Hamba Allah");
    setValidationError("");
  };

  const onChangeValueWakaf = (e) => {
    const newValue = e.target.value.replace(/[^0-9]/g, "");
    setValueWakaf(newValue);
    // setValue("valueWakaf", newValue); // Update the form value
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

  const { currentIndex, step, isFirstStep, back, next, isLastStep } = useMuliStepForm([
    <PaymentTotalForm
      onChangeBtn={onChangeBtn}
      valueWakaf={newValueWakaf}
      onChangeValueWakaf={onChangeValueWakaf}
      inputRef={inputRef}
    />,
    <UserForm
      handleInputName={handleInputName}
      isChecked={isChecked}
      onChangeCheckbox={onChangeCheckbox}
      validationError={error}
      setFullName={setFullName}
      setEmail={setEmail}
      handleTextareaChange={handleTextareaChange}
      fullName={fullName}
      email={email}
      doa={doa}
      countCharacter={count}
    />,
    <PaymentDetailForm valueWakaf={newValueWakaf} wakafById={wakadById} name={fullName} />,
  ]);

  const handleCheckOut = useCallback(
    async (e) => {
      e.preventDefault();
      if (!isLastStep) return next();
      if (currentIndex === 1) {
        if (fullName.length == 0) {
          setError(true);
          return;
        }
      }
      const body = {
        email: email,
        name: fullName,
        doa: doa,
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
          reset();
        })
        .catch((err) => {
          console.log(err.response);
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [fullName, email, doa, newValueWakaf],
  );

  return (
    <>
      <Modal
        footer={false}
        title={titleModal[currentIndex]}
        open={isModalOpen}
        onCancel={() => {
          handleCancel();
          reset();
        }}
        centered
      >
        <form onSubmit={handleCheckOut}>
          {step}
          <div className="flex gap-4 mt-4">
            {!isFirstStep && (
              <button type="button" onClick={back} className="button-back w-full">
                Kembali
              </button>
            )}
            <button
              type="submit"
              className="button-payment flex justify-center items-center  w-full"
              disabled={isLastStep ? loading : isLessThanValue || isMoreThanValue}
              s
            >
              {loading ? isLastStep ? <Spinner /> : null : null}
              <p className="ml-2">{isLastStep ? "Bayar Sekarang" : "Selanjutnya"}</p>
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};
