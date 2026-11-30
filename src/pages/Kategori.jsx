import React, { useMemo, useState } from "react";
import CardCategory from "../components/Cards/CardCategory";
import CardWakaf from "../components/Cards/CardWakaf";
import Typography from "../components/Typography/Typography";
import data from "../data/categories";
import useWakafPagination from "../api/wakafPagination";
import { Pagination } from "antd";
import Slider from "react-slick";
import { MdOutlineNavigateNext } from "react-icons/md";
import { Empty } from "antd";
import "../styles/category.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import "../components/Cards/Card.scss";
import Skeleton from "../components/Skeleton";
import { Helmet } from "react-helmet-async";

const Kategori = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [pageIndex, setPageIndex] = useState(1);
  const [selectTitle, setSelectTitle] = useState("Produktif Pembangunan");
  const [selectedCategory, setSelectedCategory] = useState("pembangunan");
  const { wakafPagination, wakafPaginationLoading } = useWakafPagination(
    pageIndex,
    selectedCategory,
  );

  const filterItem = (category) => {
    const selectCategory = data.find((x) => x.category === category);
    if (selectCategory) {
      setSelectedCategory(selectCategory.category);
      setSelectTitle(selectCategory.titleWakaf);
    } else {
      setSelectedCategory(...selectedCategory, category);
    }
  };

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
  function LeftNavButton(props) {
    const { onClick } = props;
    return (
      <div
        className="slickArrow rotate-180  absolute bottom-[4.3rem] md:bottom-[6.5rem] z-10 md:left-[-1rem] left-[-8px]"
        onClick={onClick}
      >
        <MdOutlineNavigateNext size={25} className="text-primary-40" />
      </div>
    );
  }
  function RightNavButton(props) {
    const { onClick } = props;
    return (
      <div
        className="slickArrow absolute right-[-2px] bottom-[4.3rem] md:bottom-[6.5rem]"
        onClick={onClick}
      >
        <MdOutlineNavigateNext size={25} className="text-primary-40" />
      </div>
    );
  }
  const isDataEmpty = Array.isArray(wakafPagination?.data) && wakafPagination?.data;
  const sortedWakaf = wakafPagination?.data?.sort((a, b) => b.id - a.id);

  const settings = {
    dots: isMobile ? false : true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 1,
    centerPadding: "10px",

    nextArrow: <RightNavButton />,
    prevArrow: <LeftNavButton />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Program Wakaf</title>
        <meta
          name="description"
          content="Kami memiliki beberapa kategori wakaf yang memambantu anda untuk menyalurkan wakaf anda"
        />
        <link rel="canonical" href="/kategori-wakaf" />
      </Helmet>
      <section className="pt-4 md:pt-[3rem] md:pb-[5rem]">
        <div className="maxWidth px-4 md:px-[3.2rem]">
          {!isMobile ? (
            <div className="md:flex justify-center pb-7">
              <Typography className="md:leading-[55px]" type="bold" variant="h3" color="neutral-60">
                Pilihan Kategori Wakaf
              </Typography>
            </div>
          ) : null}
          <Slider {...settings}>
            {data?.map((item, i) => (
              <div className="mx-[13px]" key={i}>
                <CardCategory
                  id={item.id}
                  title={item.title}
                  icon={item.icon}
                  category={item.category}
                  filterItem={filterItem}
                  isActive={selectedCategory.includes(item.category)}
                />
              </div>
            ))}
          </Slider>
        </div>
      </section>
      <section className="bg-whiteBg py-6 md:pt-12 md:pb-[6rem] h-full">
        <div className="maxWidth container">
          <div className="md:flex pb-7">
            <Typography variant="h4" type="bold" color="neutral-60" className="capitalize text-lg">
              Program Wakaf {selectTitle}
            </Typography>
          </div>
          {isDataEmpty ? (
            <div className="grid grid-cols-1 md:grid md:grid-cols-3 gap-8">
              {wakafPaginationLoading
                ? Array(3)
                    .fill(0)
                    .map(() => (
                      <div className="cards flex md:flex-col flex-row">
                        <div>
                          <Skeleton className="w-[6rem] h-[7rem] md:h-[12rem] md:w-full rounded-lg md:rounded-xl" />
                        </div>
                        <div className="ml-2 flex flex-col">
                          <Skeleton width={40} height={10} className="my-2" />
                          <Skeleton width={isMobile ? 50 : 100} height={10} />
                          <Skeleton width={isMobile ? 180 : 290} height={10} className="my-3" />
                          <Skeleton width={isMobile ? 180 : 290} height={10} />
                          <Skeleton width={isMobile ? 180 : 290} height={10} className="my-3" />
                        </div>
                        {!isMobile && (
                          <div className="flex justify-center">
                            <Skeleton width={160} height={35} />
                          </div>
                        )}
                      </div>
                    ))
                : null}
              {sortedWakaf?.map((item, i) => (
                <CardWakaf
                  key={i}
                  id_wakaf={item.id}
                  img={item.picture}
                  category={selectTitle}
                  collected={item.collected}
                  fundTarget={item.fund_target}
                  title={item.title}
                  due_date={item.due_date}
                />
              ))}
            </div>
          ) : (
            <div className="md:my-[11rem]">
              <Empty description={false} />
              <Typography
                className="text-center text-[10px] leading-5"
                color="text03"
                variant="body2"
              >
                Maaf, Kategori wakaf ini belum tersedia
              </Typography>
            </div>
          )}
          <div className="flex justify-end pt-10">
            {isDataEmpty ? (
              <Pagination
                total={wakafPagination?.total_online}
                itemRender={itemRender}
                showTitle={false}
                showSizeChanger={false}
                disabled={false}
                onChange={onChangePage}
              />
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
};

export default Kategori;
