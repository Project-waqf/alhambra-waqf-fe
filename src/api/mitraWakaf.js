import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";

const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useMitra = () => {
  const {
    data,
    mutate,
    error: mitraErrorLoading,
  } = useSWR(HOST + `/partners?limit=10&offset=0`, fetcher, { use: [immutable] });
  const mitraLoading = !data && !mitraErrorLoading;
  return {
    mitraLoading,
    mitraErrorLoading,
    data: data?.data,
    mutate,
  };
};
export default useMitra;
