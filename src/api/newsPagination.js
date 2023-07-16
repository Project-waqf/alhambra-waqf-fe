import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";

const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useNewsPagination = (pageIndex) => {
  const {
    data: news,
    mutate,
    error: beritaErrorLoading,
  } = useSWR(HOST + `/news?status=online&page=${pageIndex}&isUser=true&sort=desc`, fetcher, {
    use: [immutable],
  });
  const beritaLoading = !news && !beritaErrorLoading;
  return {
    beritaLoading,
    beritaErrorLoading,
    news: news,
    mutate,
  };
};
export default useNewsPagination;
