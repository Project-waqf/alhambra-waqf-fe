import React, { useState } from "react";
import CardAssetWakaf from "../components/Cards/CardAssetWakaf";
import Typography from "../components/Typography/Typography";
import useAsset from "../api/asset";
import { Pagination } from "antd";
import Skeleton from "../components/Skeleton";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import "../components/Cards/Card.scss";

const AssetWakaf = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [pageIndex, setPageIndex] = useState(1);
  const { data: assetWakaf, assetLoading } = useAsset(pageIndex);
  const itemRender = (_, type, originalElement) => {
    if (type === "prev") {
      return <a>Kembali</a>;
    }
    if (type === "next") {
      return <a>Lanjut</a>;
    }
    return originalElement;
  };
  const onChangePage = (pageIndex) => {
    setPageIndex(pageIndex);
  };
  return (
    <section className="bg-whiteBg md:pt-12 pb-[5rem] h-full">
      <div className="container maxWidth">
        <Typography color="primary-40" type="bold" variant="h3" className="text-lg">
          Aset Wakaf
        </Typography>
        <div className="pt-4 md:pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {assetLoading
              ? Array(4)
                  .fill(0)
                  .map(() => (
                    <div className="cards flex flex-col ">
                      <div>
                        <Skeleton className="rounded-lg h-[11rem] md:h-[20rem] w-full" />
                      </div>
                      <div className="ml-2 flex flex-col">
                        <Skeleton width={isMobile ? 50 : 100} height={10} className="mt-2" />
                        <Skeleton width={isMobile ? 280 : 450} height={10} className="my-3" />
                        <Skeleton width={isMobile ? 280 : 450} height={10} />
                        <Skeleton width={isMobile ? 280 : 450} height={10} className="my-3" />
                      </div>
                    </div>
                  ))
              : null}
            <CardAssetWakaf data={assetWakaf?.data} />
          </div>
        </div>
        <div className="pt-6 flex justify-end">
          <Pagination
            total={assetWakaf?.total_online}
            itemRender={itemRender}
            showTitle={false}
            showSizeChanger={false}
            disabled={false}
            onChange={onChangePage}
            defaultCurrent={1}
          />
        </div>
      </div>
    </section>
  );
};

export default AssetWakaf;
