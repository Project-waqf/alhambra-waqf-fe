import React from "react";
import { FaFacebookF, FaTwitter, FaYoutube, FaTiktok, FaInstagram } from "react-icons/fa";
import Typography from "../Typography";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="w-full bg-primary-40">
      <div className="px-[1.25rem] py-[1.5rem] md:px-[3.2rem] maxWidth">
        <Typography variant="h4" type="semibold" className="md:pt-8 text-sm" color="white">
          Wakaf Al-Hambra
        </Typography>
        <div className="grid md:grid-cols-3 md:gap-12 md:pt-6 md:pb-8 gap-3 pt-3">
          <div className="md:pb-8">
            <Typography
              variant="body3"
              color="white"
              type="normal"
              className="text-[10px] leading-5 text-left"
            >
              Wakaf Al hambra merupakan lembaga nonprofit Islami dan pengelola wakaf yang dibentuk
              oleh Yayasan Pendidikan dan Sosial Al Hambra, yang berdedikasi secara produktif dalam
              mengemban amanah utama sebagai nazhir atau pengelola wakaf umat untuk menopang
              kemajuan peradaban melalui kegiatan-kegiatan filantropis
            </Typography>
          </div>
          <div className="flex flex-col gap-3 md:pl-[4rem]">
            <Typography variant="body3" color="white" className="text-[10px] leading-5">
              Layanan Wakaf: Senin - Jumat <br />
              09.00 - 16.30
            </Typography>
            <Typography variant="body3" color="white" className="text-[10px] leading-5">
              Kompleks BTN Panakukang Indah E2/14, Kelurahan Pandang, Kecamatan Panakkukang, Kota
              Makassar, Provinsi Sulawesi Selatan 90231
            </Typography>
            <Typography
              variant="body3"
              color="white"
              className="text-[10px] leading-5 no-underline"
            >
              +628114443999
            </Typography>
          </div>
          <div className="flex flex-row md:justify-end gap-3">
            <Link to="https://web.facebook.com/profile.php?id=100086562518121" target="_blank">
              <button className="flex rounded-full bg-slate-50 h-9 w-9 border-none items-center cursor-pointer hover:text-primary-60">
                <FaFacebookF className="text-primary-40 h-5 w-9" />
              </button>
            </Link>

            <button className="flex rounded-full bg-slate-50 h-9 w-9 border-none items-center cursor-pointer hover:text-primary-60">
              <FaTwitter className="text-primary-40  h-5 w-9" />
            </button>

            <Link to="https://youtube.com/@YAYASANALHAMBRA" target="_blank">
              <button className="flex rounded-full bg-slate-50 h-9 w-9 border-none items-center cursor-pointer hover:text-primary-60">
                <FaYoutube className="text-primary-40 h-5 w-9" />
              </button>
            </Link>
            <Link
              to="https://www.tiktok.com/@wakafalhambra?is_from_webapp=1&sender_device=pc"
              target="_blank"
            >
              <button className="flex rounded-full bg-slate-50 h-9 w-9 border-none items-center cursor-pointer hover:text-primary-60">
                <FaTiktok className="text-primary-40  h-5 w-9" />
              </button>
            </Link>
            <Link
              to="https://instagram.com/yayasanalhambra?igshid=MzRlODBiNWFlZA=="
              target="_blank"
            >
              <button className="flex rounded-full bg-slate-50 h-9 w-9 border-none items-center cursor-pointer hover:text-primary-60">
                <FaInstagram className="text-primary-40  h-5 w-9" />
              </button>
            </Link>
          </div>
        </div>
        <Typography variant="btnXS" type="normal" color="primary-20">
          Copyright ©2025 · Wakaf Al-Hambra · All Right Reserved 
        </Typography>
      </div>
    </footer>
  );
};

export default Footer;
