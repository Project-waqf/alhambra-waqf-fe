import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";

const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useWakafPagination = (pageIndex, selectedCategory) => {
  const {
    data: wakafPagination,
    mutate,
    error,
  } = useSWR(
    HOST + `/wakaf?page=${pageIndex}&category=${selectedCategory}&isUser=true&status=online`,
    fetcher,
    {
      use: [immutable],
    },
  );
  const beritaLoading = !wakafPagination && !error;
  return {
    beritaLoading,
    error,
    wakafPagination: wakafPagination,
    mutate,
  };
};
export default useWakafPagination;
