import useSWR from "swr";
import axios from "axios";
import { useMemo } from "react";

export const useBeritaSingleById = (id_news) => {
  const { data, mutate, error } = useSWR(
    id_news ? `https://wakafalhambra.xyz/news/` + id_news : null,
    (key) => axios.get(key).then((res) => res.data),
  );

  const loading = !data && !error;

  return {
    loading,
    error,
    data: data?.data,
    mutate,
  };
};

export default useBeritaSingleById;
