import React, { useMemo } from "react";
import axios from "axios";
import useSWR from "swr";
import { HOST } from "../strings/index";

export const useWakafById = (slug) => {
  const { data, mutate, error } = useSWR(
    slug ? `${HOST}/wakaf/` + slug : null,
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
