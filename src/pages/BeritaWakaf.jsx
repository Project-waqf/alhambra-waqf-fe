import React, { useEffect, useState, useMemo } from "react";
import { CarouselBerita } from "../components/Carousel/CarouselBerita";
import CardBeritaWakaf from "../components/Cards/CardBeritaWakaf";
import useNewsPagination from "../api/newsPagination";
import { Pagination } from "antd";
import Skeleton from "../components/Skeleton";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;

const BeritaWakaf = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [pageIndex, setPageIndex] = useState(1);
  const { news, beritaLoading } = useNewsPagination(pageIndex);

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
    <section className="pb-[1.5rem] md:pb-20 bg-whiteBg h-full">
      <div className="container maxWidth">
        <div className="md:pt-[3rem] md:pb-6">
          <CarouselBerita />
        </div>
        <div className="space-y-9 md:mt-11 ">
          {beritaLoading
            ? Array(3)
                .fill(0)
                .map(() => (
                  <div className="flex flex-row md:gap-10 gap-5">
                    <div className="md:w-[40%]">
                      <Skeleton className="rounded md:rounded-3xl md:w-full w-[5.3rem] h-full md:h-[14rem]" />
                    </div>
                    <div className="md:w-[60%] flex flex-col">
                      <Skeleton width={40} height={10} className="my-2" />
                      <Skeleton width={isMobile ? 50 : 100} height={10} />
                      <Skeleton width={isMobile ? 180 : 590} height={10} className="mt-6 mb-3" />
                      <Skeleton width={isMobile ? 180 : 590} height={10} />
                      <Skeleton width={isMobile ? 180 : 590} height={10} className="my-3" />
                    </div>
                  </div>
                ))
            : null}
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
        </div>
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
    </section>
  );
};

export default BeritaWakaf;
