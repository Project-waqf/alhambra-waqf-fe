import useSWR from "swr";
import axios from "axios";


export const useBeritaSingleById = (slug) => {
  const { data, mutate, error } = useSWR(
    slug ? `https://wakafalhambra.xyz/news/` + slug : null,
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
