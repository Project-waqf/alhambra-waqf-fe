import axios from "axios";
import useSWR from "swr";
import { immutable } from "swr/immutable";
import { HOST } from "../strings/index";
const fetcher = async (url) => axios.get(url).then((res) => res.data);

export const useAsset = (pageIndex) => {
  const {
    data,
    mutate,
    error: assetErrorLoading,
  } = useSWR(HOST + `/asset?status=online&page=${pageIndex}&sort=desc`, fetcher, {
    use: [immutable],
  });
  const assetLoading = !data && !assetErrorLoading;
  return {
    assetLoading,
    assetErrorLoading,
    data: data,
    mutate,
  };
};
export default useAsset;
