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
import hero from "../assets/Hero.png";
import Skeleton from "../components/Skeleton/Skeleton";
import data from "../data/categories";
import { useMediaQuery } from "react-responsive";
const Home = () => {
  const { wakaf, wakafErrorLoading } = useWakaf();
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
      <section className="bg-whiteBg pt-[7rem] pb-[5rem] ">
        <div className=" container">
          <div className=" md:grid md:grid-cols-2 ">
            <div>
              <Typography
                variant="h2"
                type="bold"
                color="primary-90"
                className="text-2xl leading-8"
              >
                Mari Berlomba dan Ayo Berwakaf
              </Typography>
              <Typography
                className="py-4 md:py-8 text-xs leading-5"
                variant="body3"
                color="neutral-90"
              >
                Berbagi kepada sesama memberi jiwa rasa damai. Berbagi dengan tulus tanpa pamrih
                memberikan perasaan suka cita. ayo berwakaf bersama kami
              </Typography>
              <Link to={"/kategori-wakaf"}>
                <Button
                  className="text-xs md:text-base font-normal"
                  color="orange"
                  label="Mulai Berwakaf"
                  size="medium"
                />
              </Link>
            </div>
            <div className="pt-5 md:pt-3">
              <img src={hero} alt="hero" className="w-full" />
            </div>
          </div>
        </div>
      </section>
      <section className="py-[2.2rem] md:py-[4rem]">
        <div className="container">
          <div className="flex flex-col-reverse md:grid md:grid-cols-2 md:gap-x-6">
            <div>
              <div className="grid grid-cols-2 gap-y-6 md:gap-8 justify-items-center">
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
                    <Button label="Lihat Program Lainnya" color="orange" size="medium" />
                  </Link>
                ) : null}
              </div>
            </div>
            <div className="md:pl-8">
              <div className="md:py-[4rem]">
                <Typography color="btnColor" className="text-sm leading-5">
                  Kategori
                </Typography>
                <Typography
                  className="pt-2 md:pt-9 text-2xl leading-[32px]"
                  variant="h2"
                  color="primary-90"
                  type="bold"
                >
                  Beberapa Program Wakaf kami untuk anda
                </Typography>
                <Typography
                  className="py-5 text-xs leading-5 md:py-8 md:pt-10 "
                  variant="body3"
                  color="neutral-90"
                >
                  Kami memiliki beberapa kategori wakaf yang memambantu anda untuk menyalurkan wakaf
                  anda
                </Typography>
                {!isMobile ? (
                  <Link to={"/kategori-wakaf"}>
                    <Button
                      label="Lihat Program Lainnya"
                      color="orange"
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
        <div className="container">
          <div className="text-center pb-8">
            <Typography variant="h3" color="navy" type="bold" className="text-xl leading-7">
              Ayo Mulai Berwakaf
            </Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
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
                className="flex items-center text-center cursor-pointer text-xs"
                color="btnColor"
                variant="body1"
              >
                Lihat Lainnya
                <IoIosArrowRoundForward size={30} className="pl-1" />
              </Typography>
            </Link>
          </div>
          <div className="pt-9 md:pt-20 ">
            <Player />
          </div>
          <div className="py-9 md:p-0">
            <Typography
              variant="h3"
              color="navy"
              type="bold"
              className="text-xl text-center leading-7 md:pb-9 pb-4"
            >
              Berita Wakaf
            </Typography>
            <div className="grid md:grid-cols-2 md:gap-8 gap-4">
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
                    className="flex items-center text-center cursor-pointer"
                    color="btnColor"
                    variant="body1"
                  >
                    Lihat Lainnya
                    <IoIosArrowRoundForward size={30} className="pl-2" />
                  </Typography>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      <section className="container flex py-9 md:py-[6rem] items-center gap-3 md:justify-evenly">
        <CardIcon icon={jmlProgram} text="Jumlah Program" jumlah={summaryWakaf?.total_program} />
        <CardIcon icon={totalwakaf} text="Total Wakaf" jumlah={format(summaryWakaf?.total_wakaf)} />
        <CardIcon icon={investing} text="Jumlah Wakif" jumlah={summaryWakaf?.total_wakif} />
      </section>
      <section className="bg-whiteBg py-6 md:py-[6rem] ">
        <div className="container">
          <div className="text-center md:pb-9">
            <Typography variant="h3" color="navy" type="bold" className="text-xl leading-7">
              Mitra Wakaf Al Hambra
            </Typography>
          </div>
          <MitraWakaf />
        </div>
      </section>
    </>
  );
};

export default Home;
