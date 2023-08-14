import React, { useState } from "react";
import Typography from "../components/Typography/Typography";
import { MdContentCopy } from "react-icons/md";
import * as clipboard from "clipboard-polyfill";
import toast, { Toaster } from "react-hot-toast";
import { FaWhatsapp } from "react-icons/fa";
import Qris from "../assets/qris.jpeg";
import { Modal } from "antd";

export default function PembayaranWakaf() {
  let no_rekening = "4114114184";
  const [selectedRekening, setSelectedRekening] = useState(no_rekening);
  const onCopyNoRekening = async () => {
    const noRekening = selectedRekening.replace(/\D/g, "");
    try {
      await clipboard.writeText(noRekening);
      toast.success("No Rekening Berhasil di Copy", {
        style: {
          fontSize: 12,
        },
      });
    } catch {
      toast.error("No Rekening gagal di Copy");
    }
  };
  return (
    <>
      <section className="md:pt-[3rem] pb-[5rem] bg-whiteBg h-full">
        <div className="container maxWidth">
          <Typography color="primary-90" variant="h3" type="bold" className="text-2xl">
            Pembayaran Wakaf Manual
          </Typography>
          <Typography
            variant="body3"
            color="text02"
            className="text-justify pt-3 md:pt-4 text-xs leading-5"
          >
            Kami juga melayani pembayaran wakaf secara manual, untuk transaksi ini kami meminta anda
            untuk menghubungi kami via Whatsapp dengan mengirimakan pesan kepada kami program mana
            yang ingin anda berwakaf. Berikut adalah nomor rekening kami:
          </Typography>
          <div className="py-6">
            <Typography variant="body1" color="primary-90" className="text-base leading-6">
              Tatacara Pembayaran Wakaf Manual
            </Typography>
            <ol className="text-text02 md:text-sm text-xs leading-5 text-justify pt-3 ml-4">
              <li>
                Lihat dan tentukan program yang ingin anda wakafkan atau anda dapat menghubungi kami
                untuk membantu pilihan anda
              </li>
              <li className="pt-3">
                Setelah menentukan pilihan anda, silahkan transfer wakaf anda ke Nomor Rekening atau
                QRIS yang kami sediakan
              </li>

              <div className="pt-3 ml-[-16px] flex flex-col md:flex-row md:gap-20">
                <div>
                  <Typography variant="body3" color="primary-90" className="text-xs leading-5 pb-2">
                    Nomor Rekening Al Hambra
                  </Typography>
                  <div className="w-[20rem]">
                    <div className="shadow-xl">
                      <div className="bg-white rounded-2xl px-5 py-3">
                        <div className="flex justify-between pb-2">
                          <div className="h-[2rem] w-[6rem]">
                            <img
                              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bank_Syariah_Indonesia.svg/1280px-Bank_Syariah_Indonesia.svg.png"
                              alt="logo-bank"
                              className="h-[2rem] w-[6rem] object-contain"
                            />
                          </div>
                          <div className="h-[1.5rem] w-[2.5rem]">
                            <img
                              src="https://brand.mastercard.com/content/dam/mccom/brandcenter/brand-history/brandhistory_mc_vrt_120_2x.png"
                              alt="icon-credit"
                              className="h-[1.5rem] w-[2.5rem]  object-contain"
                            />
                          </div>
                        </div>
                        <Typography color="primary-90" className="text-xs leading-5">
                          Bank Syariah Indonesia
                        </Typography>
                      </div>
                      <div className="bg-primary-90 pl-5 py-6 pr-3 rounded-b-2xl">
                        <div className="flexBetween">
                          <Typography color="white" type="bold" variant="body1">
                            {no_rekening}
                          </Typography>
                          <button
                            className=" border-none outline-none bg-transparent cursor-pointer"
                            onClick={onCopyNoRekening}
                          >
                            <span className="text-white">
                              <MdContentCopy size={20} />
                            </span>
                          </button>
                        </div>
                        <Typography
                          variant="body3"
                          color="white"
                          className="pt-3 text-xs leading-5"
                        >
                          Atas nama: Badan Wakaf Al Hambra
                        </Typography>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <Typography
                    variant="body3"
                    color="primary-90"
                    className="pt-3 text-xs leading-5 pb-2"
                  >
                    QRIS Al Hambra
                  </Typography>
                  <div className="h-[9rem] w-[7rem] md:h-[11rem] md:w-[9rem]">
                    <img src={Qris} alt="qris-alhambra" className="w-full h-full rounded-lg" />
                  </div>
                </div>
              </div>

              <li className="py-3">
                Setelah transfer sukses, silahkan konfirmasi ke WA yang kami sediakan
              </li>
              <div className="flex gap-2">
                <a
                  target="_blank"
                  href="https://wa.me/6282215357968?text=Hello,%20saya,%20ingin%20menanyakan%20tentang%20wakaf%20?"
                >
                  <div className="h-6 w-6 text-white flex items-center justify-center rounded bg-whatsapp">
                    <FaWhatsapp size={20} />
                  </div>
                </a>
                <Typography
                  className="text-[10px] leading-5 cursor-pointer"
                  color="text01"
                  variant="body3"
                >
                  Klik Gambar Whatsapp untuk menghubungi kami
                </Typography>
              </div>
              <li className="pt-3">
                Setelah pembayaran wakaf anda terkonfirmasi, Selamat wakaf anda telah berhasil
              </li>
            </ol>
          </div>
        </div>
        <Toaster position="top-center" reverseOrder={false} />
      </section>
    </>
  );
}
