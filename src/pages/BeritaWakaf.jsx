import React, { useEffect, useState, useMemo } from "react";
import { CarouselBerita } from "../components/Carousel/CarouselBerita";
import CardBeritaWakaf from "../components/Cards/CardBeritaWakaf";
import useNewsPagination from "../api/newsPagination";
import { Pagination } from "antd";

const BeritaWakaf = () => {
  const [pageIndex, setPageIndex] = useState(1);
  const { news, beritaLoading } = useNewsPagination(pageIndex);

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
    <>
      <div className="container pb-[8rem]">
        <section className="pt-[6rem] md:pt-[8rem] md:pb-[5rem]">
          <CarouselBerita />
        </section>
        <section className="space-y-9">
          {news?.data?.map((item, i) => (
            <CardBeritaWakaf
              key={i}
              id_news={item.id_news}
              title={item.title}
              body={item.body}
              picture={item.picture}
              created_at={item.created_at}
            />
          ))}
        </section>
        <div className="pt-14 flex justify-end">
          <Pagination
            total={news?.total_online}
            itemRender={itemRender}
            showTitle={false}
            showSizeChanger={false}
            disabled={false}
            onChange={onChangePage}
            defaultCurrent={1}
          />
        </div>
      </div>
    </>
  );
};

export default BeritaWakaf;
