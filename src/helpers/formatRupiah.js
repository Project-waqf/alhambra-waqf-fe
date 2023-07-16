export const format = (input, withDashPostfix = true) => {
  if (!input || isNaN(Number(input))) {
    return "Rp 0";
  }
  let payload = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(Number(input));

  if (withDashPostfix) payload += "";

  return payload;
};
export default format;
