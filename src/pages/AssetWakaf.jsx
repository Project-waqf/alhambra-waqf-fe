import React, { useState } from "react";
import CardAssetWakaf from "../components/Cards/CardAssetWakaf";
import Typography from "../components/Typography/Typography";
import useAsset from "../api/asset";
import { Pagination } from "antd";

const AssetWakaf = () => {
  const [pageIndex, setPageIndex] = useState(1);
  const { data: assetWakaf } = useAsset(pageIndex);
  const itemRender = (_, type, originalElement) => {
    if (type === "prev") {
      return <a>Previous</a>;
    }
    if (type === "next") {
      return <a>Next</a>;
    }
    return originalElement;
  };
  const onChangePage = (pageIndex) => {
    setPageIndex(pageIndex);
  };
  return (
    <section className="container pt-[8rem] pb-[5rem]">
      <Typography color="primary-90" type="medium" variant="h3">
        Aset Wakaf
      </Typography>

      <div className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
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
    </section>
  );
};

export default AssetWakaf;
