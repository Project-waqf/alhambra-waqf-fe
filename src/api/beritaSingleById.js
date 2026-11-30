import useSWR from "swr";
import axios from "axios";
import { HOST } from "../strings/index";

export const useBeritaSingleById = (slug) => {
  const { data, mutate, error } = useSWR(
    slug ? `${HOST}/news/` + slug : null,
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
