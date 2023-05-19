import React, { useState } from "react";
import { CarouselBerita } from "../components/Carousel/CarouselBerita";
import CardBeritaWakaf from "../components/Cards/CardBeritaWakaf";
import { PaginationCard } from "../components/Pagination/Pagination";
import useNews from "../api/berita";
import { Pagination } from "antd";

const BeritaWakaf = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const { news, beritaLoading } = useNews(pageIndex, status);
  const itemRender = (_, type, originalElement) => {
    if (type === "prev") {
      return <a>Previous</a>;
    }
    if (type === "next") {
      return <a>Next</a>;
    }
    return originalElement;
  };
  return (
    <>
      <div className="container pb-[8rem]">
        <section className="pt-[8rem] pb-[5rem]">
          <CarouselBerita />
        </section>
        <section className="space-y-9">
          {news?.map((item) => (
            <CardBeritaWakaf
              id_news={item.id_news}
              title={item.title}
              body={item.body}
              picture={item.picture}
              updated_at={item.updated_at}
            />
          ))}
        </section>
        <div className="pt-14 flex justify-end">
          <Pagination
            total={news?.total_data}
            itemRender={itemRender}
            showTitle={false}
            showSizeChanger={false}
            disabled={false}
          />
        </div>
      </div>
    </>
  );
};

export default BeritaWakaf;
