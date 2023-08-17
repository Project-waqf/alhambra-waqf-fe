import React, { useState, useMemo } from "react";
import { CardSimples } from "../components/Cards/Styled/index";
import { Progress } from "antd";
import { useWakaf } from "../api/wakaf";
import { useWakafById } from "../api/wakafSingle";
import { useLocation, useParams } from "react-router-dom";
import { AiOutlinePaperClip } from "react-icons/ai";
import Typography from "../components/Typography/Typography";
import CardWakaf from "../components/Cards/CardWakaf";
import logoAlhambra from "../assets/logoAlhambra.png";
import iconProfile from "../assets/svg/ic-profil.svg";
import Button from "../components/Button";
import "../styles/detailWakaf.scss";
import format from "../helpers/formatRupiah";
import ModalPayment from "../components/Modal";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";
import parser from "html-react-parser";
import * as clipboard from "clipboard-polyfill";
import toast, { Toaster } from "react-hot-toast";
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import ImageWithFallback from "../components/ImageWithFallback";

const DetailWakaf = () => {
  let { slug } = useParams();
  const location = useLocation();
  const shareURL = `https://www.wakafalhambra.com${location.pathname}`;

  const [showModal, setShowModal] = useState(false);
  const { wakaf, wakafErrorLoading } = useWakaf();
  const { data: wakafById, error } = useWakafById(slug);
  const resultPercent = Math.round((wakafById?.collected / wakafById?.fund_target) * 100);

  const isDataEmpty = Array.isArray(wakafById?.donors) && wakafById?.donors;
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });

  const outputTextBody = useMemo(() => {
    const body = wakafById?.detail || "";
    return parser(body);
  }, [wakafById?.detail]);

  const onCopyLinkURL = async () => {
    const url = `https://www.wakafalhambra.com${location.pathname}`;
    try {
      await clipboard.writeText(url);
      toast.success("Link URL Berhasil di Copy", {
        style: {
          fontSize: 12,
        },
      });
    } catch {
      toast.error("Link URL gagal di Copy");
    }
  };

  return (
    <>
      {isMobile ? (
        <div className="w-full py-6 md:p-0 bg-whiteBg">
          <ImageWithFallback
            src={wakafById?.picture}
            fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
            className="w-full h-[11rem] object-cover object-center"
            alt="wakaf"
          />
        </div>
      ) : null}

      <div className=" md:pt-[19rem] bg-whiteBg">
        <div className="container maxWidth">
          <section className="md:flex md:justify-between gap-[3rem] md:relative md:top-[-15rem]">
            <div className="w-auto md:w-[65%]">
              {!isMobile ? (
                <div className="w-full pb-6">
                  <img
                    src={wakafById?.picture}
                    className="w-full object-cover h-[11rem] md:h-[21rem] object-center rounded-xl"
                    alt="wakaf"
                  />
                  {/* <ImageWithFallback
                    src={wakafById?.picture}
                    fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
                    className="w-full object-cover h-[11rem] md:h-[21rem] object-center rounded-xl"
                    alt="wakaf"
                  /> */}
                </div>
              ) : null}

              {isMobile ? (
                <CardSimples
                  bg="white"
                  height="auto"
                  width="auto"
                  br="12px"
                  className="shadowCards mb-6"
                >
                  <Typography
                    color="text03"
                    variant="body3"
                    type="normal"
                    className="text-[10px] leading-4"
                  >
                    Kategori&nbsp;
                    <span className="text-[10px] leading-4 md:text-sm text-btnColor font-semibold capitalize">
                      {wakafById?.category}
                    </span>
                  </Typography>
                  <div className="py-6">
                    <div className="flex justify-between">
                      <Typography
                        color="text03"
                        type="normal"
                        variant="btnXS"
                        className="text-[10px] leading-4"
                      >
                        Terkumpul
                      </Typography>

                      <Typography
                        color="text03"
                        type="normal"
                        variant="btnXS"
                        className="text-[10px] leading-4"
                      >
                        Dana Dibutuhkan
                      </Typography>
                    </div>
                    <div className="flex justify-between md:pt-2">
                      <Typography
                        color="primary-90"
                        type="semibold"
                        variant="body1"
                        className="text-xs leading-5"
                      >
                        {format(wakafById?.collected)}
                      </Typography>

                      <Typography
                        color="primary-90"
                        type="semibold"
                        variant="body1"
                        className="text-xs leading-5"
                      >
                        {format(wakafById?.fund_target)}
                      </Typography>
                    </div>
                    <Progress percent={resultPercent} strokeColor={"#3862A5"} showInfo={false} />
                    <div className="flex justify-end md:pt-2">
                      <Typography
                        color="text03"
                        type="normal"
                        variant="btnXS"
                        className="text-[10px] leading-4"
                      >
                        {wakafById?.due_date} Hari lagi
                      </Typography>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <Button
                      color="orange"
                      label="Wakaf Sekarang"
                      className="px-20 py-3"
                      onClick={() => setShowModal(true)}
                    />
                  </div>
                  <div className="socialButton">
                    <WhatsappShareButton url={shareURL} className="btn_logo bg-whatsapp">
                      <WhatsappIcon size={35} className="rounded-md" />
                    </WhatsappShareButton>
                    <FacebookShareButton url={shareURL} className="btn_logo bg-facebook ">
                      <FacebookIcon size={35} className="rounded-md" />
                    </FacebookShareButton>
                    <TwitterShareButton url={shareURL} className="btn_logo bg-twitter">
                      <TwitterIcon size={35} className="rounded-md" />
                    </TwitterShareButton>
                    <button className="btn_logo bg-neutral-70 border-none" onClick={onCopyLinkURL}>
                      <AiOutlinePaperClip size={20} />
                    </button>
                  </div>
                </CardSimples>
              ) : null}
              <CardSimples bg="white" height="auto" width="auto" br="12px" className="shadowCards">
                <Typography
                  className="leading-snug cursor-pointer pb-4 capitalize break-words"
                  type="semibold"
                  color="navy"
                  variant="body1"
                >
                  {wakafById?.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text02"
                  type="normal"
                  className="text-justify break-words"
                >
                  {outputTextBody}
                </Typography>
              </CardSimples>
            </div>
            <div className=" md:w-[35%]">
              {isMobile ? null : (
                <CardSimples
                  bg="white"
                  height="auto"
                  width="auto"
                  br="12px"
                  className="shadowCards"
                >
                  <Typography color="text03" variant="body3" type="normal">
                    Kategori&nbsp;
                    <span className="text-sm text-btnColor font-semibold capitalize">
                      {wakafById?.category}
                    </span>
                  </Typography>
                  <div className="flex justify-between pt-6">
                    <Typography color="text03" type="normal" variant="btnXS">
                      Terkumpul
                    </Typography>

                    <Typography color="text03" type="normal" variant="btnXS">
                      Dana Dibutuhkan
                    </Typography>
                  </div>
                  <div className="flex justify-between pt-2">
                    <Typography color="primary-90" type="semibold" variant="body1">
                      {format(wakafById?.collected)}
                    </Typography>

                    <Typography color="primary-90" type="semibold" variant="body1">
                      {format(wakafById?.fund_target)}
                    </Typography>
                  </div>
                  <Progress percent={resultPercent} strokeColor={"#3862A5"} showInfo={false} />
                  <div className="flex justify-end pt-2">
                    <Typography color="text03" type="normal" variant="btnXS">
                      {wakafById?.due_date} Hari lagi
                    </Typography>
                  </div>
                  <div className="flex justify-center pt-6">
                    <Button
                      color="orange"
                      size="medium"
                      label="Wakaf Sekarang"
                      onClick={() => setShowModal(true)}
                    />
                  </div>
                  <div className="socialButton">
                    <WhatsappShareButton url={shareURL} className="btn_logo bg-whatsapp">
                      <WhatsappIcon size={35} className="rounded-md" />
                    </WhatsappShareButton>
                    <FacebookShareButton url={shareURL} className="btn_logo bg-facebook ">
                      <FacebookIcon size={35} className="rounded-md" />
                    </FacebookShareButton>
                    <TwitterShareButton url={shareURL} className="btn_logo bg-twitter">
                      <TwitterIcon size={35} className="rounded-md" />
                    </TwitterShareButton>
                    <button className="btn_logo bg-neutral-70 border-none" onClick={onCopyLinkURL}>
                      <AiOutlinePaperClip size={20} />
                    </button>
                  </div>
                </CardSimples>
              )}

              <CardSimples
                bg="white"
                height="auto"
                width="auto"
                br="12px"
                className="mt-6 shadowCards"
              >
                <div className="flex gap-x-4">
                  <img src={logoAlhambra} alt="logo-alhambra" className="h-12 w-12 " />
                  <div>
                    <Typography color="text02" type="normal" variant="body3">
                      Penggalangan Wakaf Dimulai
                    </Typography>
                    <Typography color="text01" type="medium" variant="body2" className="pt-1">
                      {wakafById?.created_at}
                    </Typography>
                  </div>
                </div>
              </CardSimples>
              {/* comment doa */}
              <CardSimples
                bg="white"
                height="auto"
                width="auto"
                br="12px"
                className="mt-6 shadowCards"
              >
                <Typography color="text01" variant="body1" type="medium">
                  Doa Wakif
                </Typography>
                <div className=" overflow-auto h-[15rem]">
                  {isDataEmpty ? (
                    wakafById?.donors?.map((item, idx) => {
                      return (
                        <>
                          <div className="flex gap-x-3 py-3" key={idx}>
                            <img src={iconProfile} alt="icon-profile" className="w-8 h-8" />
                            <div className="overflow-hidden">
                              <div className="flex items-center">
                                <Typography
                                  color="text01"
                                  type="normal"
                                  variant="text"
                                  className="capitalize"
                                >
                                  {item?.name}
                                </Typography>
                                <Typography color="text03" variant="text" className="ml-2">
                                  {item?.created_at}
                                </Typography>
                              </div>

                              <Typography color="primary-90" variant="text">
                                {format(item?.fund)}
                              </Typography>

                              <Typography color="text02" variant="text" className="">
                                {item?.doa}
                              </Typography>
                            </div>
                          </div>
                          <div className="lineDivider" />
                        </>
                      );
                    })
                  ) : (
                    <div className="flex justify-center pt-7">
                      <Typography color="text03" variant="body3">
                        Belum Ada Komentar
                      </Typography>
                    </div>
                  )}

                  {/* <hr className="my-3 border-t-0 bg-neutral-60 opacity-50 dark:opacity-50" /> */}
                </div>
              </CardSimples>
            </div>
          </section>
          <section className="py-6 relative md:top-[-9rem]">
            <div className="flex items-center justify-between pb-4">
              <Typography
                color="text01"
                variant="body1"
                type="medium"
                className="text-base leading-6"
              >
                Program Lainnya
              </Typography>
              <Link to={"/kategori-wakaf"} className="no-underline decoration-inherit">
                <Typography
                  className="cursor-pointer text-sm leading-5"
                  color="btnColor"
                  variant="body3"
                >
                  Lihat Lainnya
                </Typography>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-9">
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
          </section>
          <ModalPayment
            isModalOpen={showModal}
            handleCancel={() => setShowModal(false)}
            handleOk={() => setShowModal(false)}
          />
        </div>
      </div>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
};

export default DetailWakaf;
