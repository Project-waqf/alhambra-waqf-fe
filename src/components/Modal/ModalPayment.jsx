import React, { useEffect, useState, useRef, useCallback } from "react";
import { Modal, message } from "antd";
import { PaymentTotalForm } from "./Component/PaymentTotalForm";
import { UserForm } from "./Component/UserForm";
import { PaymentDetailForm } from "./Component/PaymentDetailForm";
import { useMuliStepForm } from "./useMuliStepForm";
import { useParams } from "react-router-dom";
import { apiRequest } from "../../api/apiRequest";
import { HOST, CLIENT_KEY, SNAP_URL } from "../../strings";
import { useWakafById } from "../../api/wakafSingle";
import format from "../../helpers/formatRupiah";
import OptionMerchant from "../../data/OptionMerchant";
import "./Modal.scss";
import Spinner from "../Spinner";
import TermsAndCondition from "./TermsAndCondition";

export const ModalPayment = ({ isModalOpen, handleCancel }) => {
  let { slug } = useParams();
  const titleModal = ["", "Lengkapi Data Berikut", "Detail Pembayaran"];
  const [valueWakaf, setValueWakaf] = useState(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [doa, setDoa] = useState("");

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data: wakadById, mutate: mutateWakaf } = useWakafById(slug);
  const inputRef = useRef(null);
  const [isChecked, setIsChecked] = useState(false);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(true);
  const [count, setCount] = useState(0);

  const [payment, setPayment] = useState({ merchant: "", tax: 0 });
  const [merchant, setMerchant] = useState("");
  const [varTax, setVarTax] = useState(0);
  const [isPercentageTax, setIsPercentageTax] = useState(false);
  const [adsPayment, setAdsPayment] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [labelMerchant, setLabelMerchant] = useState("");
  const [imgMerchant, setImgMerchant] = useState("");
  const [showTermsAndCons, setShowTermsAndCons] = useState(false);
  const selectRef = useRef(null);
  const maxLength = 80;
  const isLessThanValue = valueWakaf < 1 || NaN;
  // const doaMoreThanValue = count > maxLength;
  const isMoreThanValue = wakadById?.fund_target < valueWakaf;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.value = format(valueWakaf);
    }
  }, [valueWakaf]);

  useEffect(() => {
    // Tax persentase (Gopay, QRIS, dll) dihitung dari nilai wakaf; tax flat
    // (VA) dipakai apa adanya. Ini cuma estimasi untuk ditampilkan ke user,
    // nilai final yang sebenarnya ditagihkan tetap dihitung ulang di backend.
    if (isPercentageTax) {
      const fee = valueWakaf * varTax;
      setPayment({ merchant: merchant, tax: parseInt(fee) });
      setAdsPayment(fee);
    } else {
      setAdsPayment(varTax);
      setPayment({ merchant: merchant, tax: parseInt(varTax) });
    }
  }, [varTax, isPercentageTax, merchant, adsPayment, valueWakaf]);
  const onChangeBtn = ({ target: { value } }) => {
    setValueWakaf(value);
  };

  const reset = () => {
    setFullName("");
    setDoa("");
    setEmail("");
    setValueWakaf(0);
    setSelectedOption(null);
    goTo(0);
  };

  // Dipanggil setelah Snap memberi status akhir (sukses/pending). Menutup
  // modal, mengembalikan form ke step awal, dan refresh data wakaf (nominal
  // terkumpul) di halaman detail supaya perubahan langsung terlihat tanpa
  // perlu reload manual.
  const closeAfterPayment = () => {
    reset();
    handleCancel();
    mutateWakaf();
  };
  const isOptionSelected = () => {
    return selectedOption !== null;
  };

  const handleChangeMerchant = (value) => {
    setSelectedOption(value);
    const selectedMerchant = OptionMerchant.find((item) => item.id === value);
    setVarTax(selectedMerchant.tax);
    setIsPercentageTax(!!selectedMerchant.isPercentage);
    setMerchant(selectedMerchant.valueMerchant);
    setLabelMerchant(selectedMerchant.label);
    setImgMerchant(selectedMerchant.imageUrl);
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
    const value = e.target.value;
    setFullName(value);
  };

  const onChangeCheckbox = (e) => {
    const checked = e.target.checked;
    setIsChecked(checked);
    setFullName("Hamba Allah");
  };

  const onChangeValueWakaf = (e) => {
    const newValue = e.target.value.replace(/[^0-9]/g, "");
    setValueWakaf(newValue);
  };
  const newValueWakaf = parseInt(valueWakaf);
  const totalPayment = newValueWakaf + parseInt(adsPayment);
  Window.prototype.snap = null;

  useEffect(() => {
    return () => {
      reset();
    };
  }, []);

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

  const { currentIndex, step, isFirstStep, back, next, goTo, isLastStep, isSecStep } = useMuliStepForm([
    <PaymentTotalForm
      onChangeBtn={onChangeBtn}
      valueWakaf={newValueWakaf}
      onChangeValueWakaf={onChangeValueWakaf}
      inputRef={inputRef}
      onChangeMerchant={handleChangeMerchant}
      tax={adsPayment}
      selectRef={selectRef}
      wakadById={wakadById}
      selectedOption={selectedOption}
    />,
    <UserForm
      handleInputName={handleInputName}
      isChecked={isChecked}
      onChangeCheckbox={onChangeCheckbox}
      setIsCheckboxChecked={setIsCheckboxChecked}
      isCheckboxChecked={isCheckboxChecked}
      validationError={error}
      setFullName={setFullName}
      setEmail={setEmail}
      handleTextareaChange={handleTextareaChange}
      fullName={fullName}
      email={email}
      doa={doa}
      countCharacter={count}
      setShowTermsAndCons={setShowTermsAndCons}
    />,
    <PaymentDetailForm
      valueWakaf={totalPayment}
      wakafById={wakadById}
      name={fullName}
      labelMerchant={labelMerchant}
      imgMerchant={imgMerchant}
    />,
  ]);

  const handleCheckOut = useCallback(
    async (e) => {
      e.preventDefault();
      // if (!isLastStep) return next();

      if (!isLastStep) {
        if (!isOptionSelected()) {
          message.error("Pilih metode pembayaran terlebih dahulu!");
          if (selectRef.current) {
            selectRef.current.focus();
          }
          return;
        }
        return next();
      }
      const body = {
        email: email,
        name: fullName,
        doa: doa,
        gross_amount: newValueWakaf,
        id_wakaf: wakadById.id,
        payment: payment,
      };

      setLoading(true);
      await apiRequest(`${HOST}/wakaf/pay`, "post", body)
        .then((res) => {
          const snapToken = res.token;
          snap.pay(snapToken, {
            onSuccess: function (result) {
              console.log("success");
              console.log(result);
              message.success("Pembayaran berhasil, terima kasih atas wakafnya!");
              closeAfterPayment();
            },
            onPending: function (result) {
              console.log("pending");
              console.log(result);
              message.info("Pembayaran kamu sedang diproses, selesaikan pembayaran sesuai instruksi.");
              closeAfterPayment();
            },
            onError: function (result) {
              console.log("error");
              console.log(result);
              message.error("Pembayaran gagal, silakan coba lagi.");
            },
            onClose: function () {
              console.log("customer closed the popup without finishing the payment");
            },
          });
        })
        .catch((err) => {
          console.log(err.response);
        })
        .finally(() => {
          setLoading(false);
        });
    },
    [fullName, email, doa, newValueWakaf, isLastStep, selectedOption],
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
        width={500}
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
              className="button-payment flex justify-center items-center w-full"
              disabled={isLastStep ? loading : isLessThanValue || isMoreThanValue}
            >
              {loading ? isLastStep ? <Spinner /> : null : null}
              <p className="ml-2">{isLastStep ? "Bayar Sekarang" : "Selanjutnya"}</p>
            </button>
          </div>
        </form>
      </Modal>
      <TermsAndCondition
        isModalOpen={showTermsAndCons}
        handleCancel={() => setShowTermsAndCons(false)}
      />
    </>
  );
};
