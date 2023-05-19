import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";
const URL = HOST + "/news";
const fetcher = async (url) => axios.get(URL).then((res) => res.data);

export const useNews = (pageIndex, status) => {
  const {
    data: news,
    mutate,
    error: beritaErrorLoading,
  } = useSWR(HOST + `/news?status=${status}&page=${pageIndex}`, fetcher, { use: [immutable] });
  const beritaLoading = !news && !beritaErrorLoading;
  return {
    beritaLoading,
    beritaErrorLoading,
    news: news?.data,
    mutate,
  };
};
export default useNews;
