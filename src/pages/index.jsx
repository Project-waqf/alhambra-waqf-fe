import React, { useMemo, useState } from "react";
import jmlProgram from "../assets/svg/Product.svg";
import totalwakaf from "../assets/svg/Investing.svg";
import investing from "../assets/svg/Ecology.svg";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link } from "react-router-dom";
import CardBeritaHome from "../components/Cards/CardBeritaHome";
import CardCategory from "../components/Cards/CardCategory";
import CardWakaf from "../components/Cards/CardWakaf";
import Button from "../components/Button";
import Player from "../components/VideoPlayer/Player";
import Typography from "../components/Typography/Typography";
import { useWakaf } from "../api/wakaf";
import useNewsSingle from "../api/news";
import CardIcon from "../components/Cards/CardIcon";
import { MitraWakaf } from "../components/Carousel/MitraWakaf";
import useSummary from "../api/summary";
import format from "../helpers/formatRupiah";
import hero from "../assets/home2.png";
import Skeleton from "../components/Skeleton/Skeleton";
import data from "../data/categories";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import "../components/Cards/Card.scss";

const Home = () => {
  const { wakaf, wakafLoading } = useWakaf();
  const { newsSingle, newsLoading } = useNewsSingle();
  const { data: summaryWakaf, loading } = useSummary();
  const [selectedCategory, setSelectedCategory] = useState("");
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });

  const filterItem = (category) => {
    const selectCategory = data.find((x) => x.category === category);
    if (selectCategory) {
      setSelectedCategory(selectCategory.category);
    } else {
      setSelectedCategory(...selectedCategory, category);
    }
  };

  return (
    <>
      <section className="bg-whiteBg md:pb-[3rem] md:pt-[5rem] w-full ">
        <div className="container maxWidth">
          <div className="md:grid md:grid-cols-2 ">
            <div className="flex flex-col justify-center">
              <Typography
                variant="h2"
                type="bold"
                color="primary-40"
                className="text-2xl leading-8 md:w-[80%]"
              >
                Mari Berlomba Kebaikan dan Ayo Berwakaf
              </Typography>
              <Typography
                className="py-4 md:py-8 text-xs leading-5 md:w-[89%] w-full"
                variant="body3"
                color="neutral-40"
              >
                Berbagi kepada sesama memberi jiwa rasa damai. Berbagi dengan tulus tanpa pamrih
                memberikan perasaan suka cita. ayo berwakaf bersama kami
              </Typography>
              <Link to={"/kategori-wakaf"}>
                <Button
                  className="text-xs md:text-base font-normal"
                  color="primary"
                  label="Mulai Berwakaf"
                  size="medium"
                />
              </Link>
            </div>
            <div className="pt-7 md:pt-0">
              <img
                src={hero}
                alt="hero"
                className="w-full md:h-[20.5rem] h-[13rem] rounded-xl object-cover md:object-center"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="py-[2.2rem] md:py-[4rem]">
        <div className="maxWidth container">
          <div className="flex flex-col-reverse md:grid md:grid-cols-2 md:justify-between">
            <div className="flex flex-col md:items-start">
              <div className="grid grid-cols-2 gap-y-6 md:gap-7 justify-items-center">
                {data?.slice(0, 4)?.map((item, idx) => (
                  <Link
                    to={"/kategori-wakaf"}
                    preventScrollReset={true}
                    className="no-underline decoration-transparent text-text01"
                  >
                    <CardCategory
                      id={item.id}
                      title={item.title}
                      icon={item.icon}
                      category={item.category}
                      key={idx}
                      filterItem={filterItem}
                    />
                  </Link>
                ))}
              </div>
              <div className="flex justify-center items-center pt-6">
                {isMobile ? (
                  <Link to={"/kategori-wakaf"}>
                    <Button label="Lihat Program Lainnya" color="primary" size="medium" />
                  </Link>
                ) : null}
              </div>
            </div>
            <div className="md:pl-8">
              <div className="md:py-[4rem]">
                <Typography color="primary-40" className="text-sm leading-5">
                  Kategori
                </Typography>
                <Typography
                  className="pt-2 md:pt-9 text-2xl leading-[32px]"
                  variant="h2"
                  color="primary-40"
                  type="bold"
                >
                  Beberapa Program Wakaf kami untuk anda
                </Typography>
                <Typography
                  className="py-5 text-xs leading-5 md:py-8 md:pt-10 "
                  variant="body3"
                  color="neutral-40"
                >
                  Kami memiliki beberapa kategori wakaf yang memambantu anda untuk menyalurkan wakaf
                  anda
                </Typography>
                {!isMobile ? (
                  <Link to={"/kategori-wakaf"}>
                    <Button
                      label="Lihat Program Lainnya"
                      color="primary"
                      size="medium"
                      className="text-base"
                    />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-whiteBg py-6 md:py-[4rem]">
        <div className="container maxWidth">
          <div className="text-center pb-8">
            <Typography variant="h3" color="neutral-60" type="bold" className="text-xl leading-7">
              Ayo Mulai Berwakaf
            </Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {wakafLoading
              ? Array(3)
                  .fill(0)
                  .map(() => (
                    <div className="cards flex md:flex-col flex-row">
                      <div>
                        <Skeleton className="w-[8rem] h-[7rem] md:h-[12rem] md:w-full rounded-lg md:rounded-xl" />
                      </div>
                      <div className="ml-2 flex flex-col">
                        <Skeleton width={40} height={10} className="my-2" />
                        <Skeleton width={isMobile ? 40 : 100} height={10} />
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
            {wakaf?.slice(0, 3).map((item, i) => (
              <CardWakaf
                key={i}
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
          <div className="flex justify-center pt-4">
            <Link to={"/kategori-wakaf"} className="no-underline">
              <Typography
                className="flex items-center text-center cursor-pointer text-xs hover:text-primary-60"
                color="primary-40"
                variant="body1"
                type="medium"
              >
                Lihat Lainnya
                <IoIosArrowRoundForward size={40} className="pl-1" />
              </Typography>
            </Link>
          </div>
          <div className="pt-9 md:pt-20 ">
            <Player />
          </div>
          <div className="py-9 md:p-0">
            <Typography
              variant="h3"
              color="neutral-60"
              type="bold"
              className="text-xl text-center leading-7 md:pb-9 pb-4"
            >
              Berita Wakaf
            </Typography>
            <div className="grid md:grid-cols-2 md:gap-y-[7rem] gap-4 ">
              {newsLoading
                ? Array(2)
                    .fill(0)
                    .map(() => (
                      <div className="flex flex-row">
                        <Skeleton width={isMobile ? 90 : 200} height={100} />
                        <div className="flex flex-col ml-4">
                          <Skeleton width={isMobile ? 50 : 100} height={10} className="mb-5" />
                          <Skeleton width={isMobile ? 200 : 300} height={10} />
                          <Skeleton width={isMobile ? 200 : 300} height={10} className="my-2" />
                          <Skeleton width={isMobile ? 200 : 300} height={10} className="mt-4" />
                        </div>
                      </div>
                    ))
                : null}
              {newsSingle?.slice(0, 2).map((item, i) => (
                <CardBeritaHome
                  key={i}
                  id_news={item.id_news}
                  title={item.title}
                  body={item.body}
                  picture={item.picture}
                  updated_at={item.updated_at}
                />
              ))}
            </div>
            {!isMobile ? (
              <div className=" flex justify-center py-7">
                <Link to={"/berita-wakaf"} className="no-underline">
                  <Typography
                    className="flex items-center text-center cursor-pointer hover:text-primary-60"
                    color="primary-40"
                    variant="body1"
                    type="medium"
                  >
                    Lihat Lainnya
                    <IoIosArrowRoundForward size={40} className="pl-1" />
                  </Typography>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <section className=" flex py-9 md:py-[6rem] items-center gap-3 md:justify-evenly maxWidth container">
        <CardIcon icon={jmlProgram} text="Jumlah Program" jumlah={summaryWakaf?.total_program} />
        <CardIcon icon={totalwakaf} text="Total Wakaf" jumlah={format(summaryWakaf?.total_wakaf)} />
        <CardIcon icon={investing} text="Jumlah Wakif" jumlah={summaryWakaf?.total_wakif} />
      </section>
      <MitraWakaf className="maxWidth container" />
    </>
  );
};

export default Home;
