import React, { useMemo, useState } from "react";
import CardCategory from "../components/Cards/CardCategory";
import CardWakaf from "../components/Cards/CardWakaf";
import Typography from "../components/Typography/Typography";
import data from "../data/categories";
import useWakafPagination from "../api/wakafPagination";
import { Pagination } from "antd";
import Slider from "react-slick";
import chevronLeft from "../assets/svg/chevronLeft.svg";
import { Empty } from "antd";
import "../styles/category.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Kategori = () => {
  const [pageIndex, setPageIndex] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("pembangunan");
  const { wakafPagination, wakafPaginationLoading } = useWakafPagination(
    pageIndex,
    selectedCategory,
  );

  const filterItem = (category) => {
    const selectCategory = data.find((x) => x.category === category);
    if (selectCategory) {
      setSelectedCategory(selectCategory.category);
    } else {
      setSelectedCategory(...selectedCategory, category);
    }
  };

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
  function LeftNavButton(props) {
    const { onClick } = props;
    return (
      <div
        className="slick-arrow absolute bottom-[4.3rem] md:bottom-[6.5rem] z-10 md:left-[-1rem] left-[-8px]"
        onClick={onClick}
      >
        <img src={chevronLeft} alt="arrow_left" className="h-3 w-3" />
      </div>
    );
  }
  function RightNavButton(props) {
    const { onClick } = props;
    return (
      <div
        className="slick-arrow rotate-180  absolute right-0 bottom-[4.3rem] md:bottom-[6.5rem]"
        onClick={onClick}
      >
        <img src={chevronLeft} alt="arrow_right" className="h-3 w-3" />
      </div>
    );
    0.5;
  }
  const isDataEmpty = Array.isArray(wakafPagination?.data) && wakafPagination?.data;
  const sortedWakaf = wakafPagination?.data?.sort((a, b) => b.id - a.id);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    centerPadding: "100px",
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
      <section className="pt-[8rem] pb-[5rem] ">
        <div className=" container">
          <div className=" md:flex justify-center pb-7">
            <Typography className="md:leading-[55px]" type="bold" variant="h2" color="navy">
              Pilihan Kategori Wakaf
            </Typography>
          </div>
          <Slider {...settings} className="">
            {data?.map((item) => (
              <div>
                <CardCategory
                  id={item.id}
                  title={item.title}
                  icon={item.icon}
                  category={item.category}
                  key={item.id}
                  filterItem={filterItem}
                  isActive={selectedCategory.includes(item.category)}
                />
              </div>
            ))}
          </Slider>
        </div>
      </section>
      <section className="bg-[#FBFBFB] py-[4rem]">
        <div className=" container">
          <div className="md:flex pb-7 ">
            <Typography variant="h3" type="bold" color="navy" className="capitalize">
              Program Wakaf {selectedCategory}
            </Typography>
          </div>
          {isDataEmpty ? (
            <div className="grid grid-cols-1 md:grid md:grid-cols-3 gap-8">
              {sortedWakaf?.map((item) => (
                <CardWakaf
                  key={item.id}
                  id_wakaf={item.id}
                  img={item.picture}
                  category={item.category}
                  collected={item.collected}
                  fundTarget={item.fund_target}
                  title={item.title}
                  due_date={item.due_date}
                />
              ))}
            </div>
          ) : (
            <div>
              <Empty description="Maaf, Kategori wakaf ini belum tersedia" />
            </div>
          )}
        </div>
        <div className="container pt-14 flex justify-end">
          {isDataEmpty ? (
            <Pagination
              total={wakafPagination?.total_online}
              itemRender={itemRender}
              showTitle={false}
              showSizeChanger={false}
              disabled={false}
              onChange={onChangePage}
              // defaultCurrent={1}
            />
          ) : null}
        </div>
      </section>
    </>
  );
};

export default Kategori;
