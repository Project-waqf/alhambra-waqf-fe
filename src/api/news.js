import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";

const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useNewsSingle = () => {
  const {
    data: newsSingle,
    mutate,
    error: newsErrorLoading,
  } = useSWR(HOST + `/news?status=online&isUser=true`, fetcher, { use: [immutable] });
  const newsLoading = !newsSingle && !newsErrorLoading;
  return {
    newsLoading,
    newsErrorLoading,
    newsSingle: newsSingle?.data,
    mutate,
  };
};
export default useNewsSingle;
