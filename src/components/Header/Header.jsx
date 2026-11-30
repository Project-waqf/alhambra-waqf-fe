import React, { useState } from "react";
import Search from "../Search/Search";
import logo from "../../assets/logo1.png";
import "./Header.scss";
import { NavLink } from "react-router-dom";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { HiOutlineChevronDown } from "react-icons/hi";
import { Drawer, Dropdown, message, Space } from "antd";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import clsx from "clsx";

const Header = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [open, setOpen] = useState(false);

  const navLinkStyle = ({ isActive }) => {
    return {
      color: isActive ? "#224E9A" : "#a1a3a0",
    };
  };
  const items = [
    {
      key: "1",
      label: (
        <NavLink to="/tentang-alhambra" className="no-underline ">
          <li className="text-neutral-40">Tentang Kami</li>
        </NavLink>
      ),
    },
    {
      key: "2",
      label: (
        <NavLink to="/aset-wakaf" className="no-underline">
          <li className="text-neutral-40">Aset Wakaf</li>
        </NavLink>
      ),
    },
  ];
  return (
    <>
      {isMobile ? (
        <>
          <nav className="shadownav containerHeader">
            <div className=" flex justify-between items-center navbar">
              <div className="mr-3">
                <NavLink to="/">
                  <img src={logo} alt="Logo" className="h-12 w-12" />
                </NavLink>
              </div>
              <div>
                <Search />
              </div>
              <div className="ml-3">
                {open ? (
                  <AiOutlineClose size={20} color="#224e9a" onClick={() => setOpen(false)} />
                ) : (
                  <AiOutlineMenu color="#224e9a" size={20} onClick={() => setOpen(true)} />
                )}
              </div>
            </div>
          </nav>
          <Drawer
            width={250}
            placement="left"
            closable={false}
            onClose={() => setOpen(false)}
            open={open}
          >
            <div className="pb-4">
              <NavLink to="/">
                <img src={logo} alt="Logo" className="h-12 w-12" />
              </NavLink>
            </div>
            <ul
              onClick={() => setOpen(false)}
              className=" text-sm text-Neutral-800 list-none gap-y-4 flex flex-col"
            >
              <NavLink to="/" style={navLinkStyle} className="no-underline">
                <li>Home</li>
              </NavLink>
              <NavLink to="/kategori-wakaf" style={navLinkStyle} className="no-underline">
                <li>Kategori</li>
              </NavLink>
              <NavLink to="/berita-wakaf" style={navLinkStyle} className="no-underline">
                <li>Berita Wakaf</li>
              </NavLink>
              <NavLink to="/pembayaran-wakaf" style={navLinkStyle} className="no-underline">
                <li>Pembayaran Wakaf</li>
              </NavLink>
              <NavLink to="/aset-wakaf" style={navLinkStyle} className="no-underline">
                <li>Aset Wakaf</li>
              </NavLink>
              <NavLink to="/tentang-alhambra" style={navLinkStyle} className="no-underline">
                <li>Tentang Kami</li>
              </NavLink>
            </ul>
          </Drawer>
        </>
      ) : (
        <nav className="containerHeader">
          <div className="shadownav navbar">
            <div className="flex items-center">
              <NavLink to="/">
                <img src={logo} alt="Logo" className="mr-8 h-12 w-12" />
              </NavLink>
              <ul className="hidden sm:hidden md:hidden lg:flex gap-x-8 text-base lg:text-[15px] font-normal text-Neutral-800  list-none">
                <NavLink to="/" style={navLinkStyle} className="no-underline">
                  <li>Home</li>
                </NavLink>
                <NavLink to="/kategori-wakaf" style={navLinkStyle} className="no-underline">
                  <li>Kategori</li>
                </NavLink>
                <NavLink to="/berita-wakaf" style={navLinkStyle} className="no-underline">
                  <li>Berita Wakaf</li>
                </NavLink>
                <NavLink to="/pembayaran-wakaf" style={navLinkStyle} className="no-underline">
                  <li>Pembayaran Wakaf</li>
                </NavLink>
                <Dropdown
                  menu={{
                    items,
                    itemRef: "/",
                  }}
                  className={(clsx("z-50 mb-0!important"), navLinkStyle)}
                >
                  <li
                    onClick={(e) => e.preventDefault()}
                    className="flex justify-center items-center gap-1"
                  >
                    <Space className="text-base cursor-pointer">Tentang Kami</Space>
                    <HiOutlineChevronDown />
                  </li>
                </Dropdown>
              </ul>
            </div>
            <div className="flex items-center">
              <Search />
            </div>
          </div>
        </nav>
      )}
    </>
  );
};
export default Header;
