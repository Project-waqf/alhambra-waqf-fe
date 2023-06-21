import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";

const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useSearch = (wordEntered) => {
  const { data, mutate, error } = useSWR(HOST + `/wakaf?isUser=true&status=online`, fetcher, {
    use: [immutable],
  });
  const searchLoading = !data && !error;
  return {
    searchLoading,
    error,
    data: data?.data,
    mutate,
  };
};
export default useSearch;
