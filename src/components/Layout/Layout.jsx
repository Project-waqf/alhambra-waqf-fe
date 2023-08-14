import React from "react";
import Page from "./Page";
import Content from "./Content";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
const Layout = ({ children, className }) => {
  return (
    <Page className={className}>
      <Header />
      <Content>{children}</Content>
      <Footer />
    </Page>
  );
};

export default Layout;
