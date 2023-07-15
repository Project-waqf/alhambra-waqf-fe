import React, { useState, useMemo } from "react";
import { CardSimples } from "../components/Cards/Styled/index";
import { Progress } from "antd";
import { useWakaf } from "../api/wakaf";
import { useWakafById } from "../api/wakafSingle";
import { useParams } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { AiOutlinePaperClip } from "react-icons/ai";
import Typography from "../components/Typography/Typography";
import CardWakaf from "../components/Cards/CardWakaf";
import logoAlhambra from "../assets/logoAlhambra.png";
import iconProfile from "../assets/svg/ic-profil.svg";
import Button from "../components/Button";
import "../styles/detailWakaf.scss";
import format from "../helpers/formatRupiah";
import ModalPayment from "../components/Modal";
import { Empty } from "antd";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";
import parser from "html-react-parser";

const DetailWakaf = () => {
  let { id_wakaf } = useParams();
  const [showModal, setShowModal] = useState(false);
  const { wakaf, wakafErrorLoading } = useWakaf();
  const { data: wakafById, error } = useWakafById(id_wakaf);
  const resultPercent = Math.round((wakafById?.collected / wakafById?.fund_target) * 100);

  const isDataEmpty = Array.isArray(wakafById?.donors) && wakafById?.donors;
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });

  const outputTextBody = useMemo(() => {
    const body = wakafById?.detail || "";
    return parser(body);
  }, [wakafById?.detail]);
  return (
    <>
      <div className="w-full mt-20 py-6 md:p-0">
        <img
          src={
            wakafById?.picture ||
            "https://images.pexels.com/photos/8148443/pexels-photo-8148443.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          }
          alt="wakaf"
          className="w-full h-[11rem] md:h-[35rem] object-cover object-center"
        />
      </div>
      <div className="container">
        <section className="md:flex md:justify-between gap-[3rem] md:relative md:top-[-15rem]">
          <div className="w-auto md:w-[80%]">
            {isMobile ? (
              <CardSimples
                bg="white"
                height="auto"
                width="auto"
                br="12px"
                className="shadow-custom mb-6"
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
                  <div className="btn_logo bg-whatsapp">
                    <FaWhatsapp size={25} />
                  </div>
                  <div className="btn_logo bg-facebook ">
                    <FaFacebookF size={20} />
                  </div>
                  <div className="btn_logo bg-twitter">
                    <FaTwitter size={20} />
                  </div>
                  <div className="btn_logo bg-neutral-70">
                    <AiOutlinePaperClip size={20} />
                  </div>
                </div>
              </CardSimples>
            ) : null}
            <CardSimples
              bg="white"
              height="auto"
              width="max-w-max"
              br="12px"
              className="shadow-custom "
            >
              <Typography
                className="leading-snug cursor-pointer multiline-ellipsis pb-5 capitalize"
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
                className=" text-justify text-clip"
              >
                Warga Palestina, Sheraze Aliya Gaza membagikan video progress pembangunan masjid
                tersebut lewat video yang diunggah di akun Instagramnya, @sheraze_aliya_gaza. Di
                video tersebut, terlihat bahwa progres pembangunan Masjid Syaikh Ajlin sudah
                memasuki tahap akhir.
                <br />
                <br />
                {outputTextBody}
                Warga Palestina, Sheraze Aliya Gaza membagikan video progress pembangunan masjid
                tersebut lewat video yang diunggah di akun Instagramnya, @sheraze_aliya_gaza. Di
                video tersebut, terlihat bahwa progres pembangunan Masjid Syaikh Ajlin sudah
                memasuki tahap akhir Warga Palestina, Sheraze Aliya Gaza membagikan video progress
                pembangunan masjid tersebut lewat video yang diunggah di akun Instagramnya,
                @sheraze_aliya_gaza.
                <br />
                <br /> Di video tersebut, terlihat bahwa progres pembangunan Masjid Syaikh Ajlin
                sudah memasuki tahap akhir Warga Palestina, Sheraze Aliya Gaza membagikan video
                progress pembangunan masjid tersebut lewat video yang diunggah di akun Instagramnya,
                @sheraze_aliya_gaza. Di video tersebut, terlihat bahwa progres pembangunan Masjid
                Syaikh Ajlin sudah memasuki tahap akhir
              </Typography>
            </CardSimples>
          </div>
          <div className=" md:w-[40%]">
            {isMobile ? null : (
              <CardSimples
                bg="white"
                height="auto"
                width="auto"
                br="12px"
                className="shadow-custom "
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
                  <div className="btn_logo bg-whatsapp">
                    <FaWhatsapp size={25} />
                  </div>
                  <div className="btn_logo bg-facebook ">
                    <FaFacebookF size={20} />
                  </div>
                  <div className="btn_logo bg-twitter">
                    <FaTwitter size={20} />
                  </div>
                  <div className="btn_logo bg-neutral-70">
                    <AiOutlinePaperClip size={20} />
                  </div>
                </div>
              </CardSimples>
            )}

            <CardSimples
              bg="white"
              height="auto"
              width="auto"
              br="12px"
              className="mt-6 shadow-custom"
            >
              <div className="flex gap-x-4">
                <img src={logoAlhambra} alt="logo-alhambra" className="h-12 w-12 " />
                <div>
                  <Typography color="text02" type="medium" variant="body3">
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
              className="mt-6 shadow-custom"
            >
              <Typography color="text01" variant="body1" type="medium">
                Doa Wakif
              </Typography>
              <div className=" overflow-auto h-[15rem]">
                {isDataEmpty ? (
                  wakafById?.donors?.map((item, idx) => {
                    return (
                      <>
                        <div className="flex gap-x-3 py-3">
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
            {wakaf?.slice(0, 3).map((item) => (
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
        </section>
        <ModalPayment
          isModalOpen={showModal}
          handleCancel={() => setShowModal(false)}
          handleOk={() => setShowModal(false)}
        />
      </div>
    </>
  );
};

export default DetailWakaf;
