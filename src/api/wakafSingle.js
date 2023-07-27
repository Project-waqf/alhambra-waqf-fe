import React, { useMemo } from "react";
import axios from "axios";
import useSWR from "swr";

export const useWakafById = (slug) => {
  const { data, mutate, error } = useSWR(
    slug ? `https://wakafalhambra.xyz/wakaf/` + slug : null,
    (key) => axios.get(key).then((res) => res.data),
  );
  const loading = !data && !error;
  return {
    loading,
    error,
    data,
    mutate,
  };
};
export default useWakafById;
