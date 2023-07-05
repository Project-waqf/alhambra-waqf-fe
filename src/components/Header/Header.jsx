import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo1.png";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { HiOutlineChevronDown } from "react-icons/hi";
import { Drawer, Dropdown, message, Space } from "antd";
import Search from "../Search";
import { useMediaQuery } from "react-responsive";

const Header = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [open, setOpen] = useState(false);

  const navLinkStyle = ({ isActive }) => {
    return {
      color: isActive ? "#F98D3E" : "#A5A6AC",
    };
  };
  const items = [
    {
      key: "1",
      label: (
        <NavLink to="/tentang-alhambra" className="no-underline">
          <li>Tentang Kami</li>
        </NavLink>
      ),
    },
    {
      key: "2",
      label: (
        <NavLink to="/asset-wakaf" className="no-underline">
          <li>Asset Wakaf</li>
        </NavLink>
      ),
    },
  ];
  return (
    <>
      {isMobile ? (
        <>
          <nav className="shadownav h-20 flex items-center w-full bg-[#FBFBFB] z-20 fixed ">
            <div className="container flex justify-between items-center">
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
                  <AiOutlineClose size={20} color="#F98D3E" onClick={() => setOpen(false)} />
                ) : (
                  <AiOutlineMenu color="#F98D3E" size={20} onClick={() => setOpen(true)} />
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
                <li>Kategori</li>{" "}
              </NavLink>
              <NavLink to="/berita-wakaf" style={navLinkStyle} className="no-underline">
                <li>Berita Wakaf</li>
              </NavLink>
              <NavLink to="/pembayaran-wakaf" style={navLinkStyle} className="no-underline">
                <li>Pembayaran Wakaf</li>
              </NavLink>
              <NavLink to="/asset-wakaf" style={navLinkStyle} className="no-underline">
                <li>Asset Wakaf</li>
              </NavLink>
              <NavLink to="/tentang-alhambra" style={navLinkStyle} className="no-underline">
                <li>Tentang Kami</li>
              </NavLink>
            </ul>
          </Drawer>
        </>
      ) : (
        <nav className="shadownav h-20 flex items-center w-full bg-[#FBFBFB] z-20 fixed ">
          <div className="container flex justify-between items-center">
            <div className=" flex items-center">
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
                  className="z-50 mb-0!important"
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
