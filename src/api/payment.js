import axios from "axios";
import { HOST } from "../strings/index";

export const usePaymentWakaf = (name, value, doa) => {
  const url = HOST + "/wakaf/pay";

  const configPayment = {
    // timeout: 8888,
    headers: {
      "Content-Type": "application/json",
    },
  };
  const body = {
    name: name,
    doa: doa,
    gross_amount: value,
  };

  return axios.post(url, body, configPayment);
};
