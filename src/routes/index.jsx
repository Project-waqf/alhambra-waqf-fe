import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import ScrollToTop from "../helpers/onChangeRoutes.js";
import { NotFound } from "../pages/NotFound";

const Home = lazy(() => import("../pages/index"));
const Kategori = lazy(() => import("../pages/Kategori"));
const PembayaranWakaf = lazy(() => import("../pages/PembayaranWakaf"));
const TentangKami = lazy(() => import("../pages/TentangKami"));
const BeritaWakaf = lazy(() => import("../pages/BeritaWakaf"));
const DetailWakaf = lazy(() => import("../pages/DetailWakaf"));
const AssetWakaf = lazy(() => import("../pages/AssetWakaf"));
const DetailBerita = lazy(() => import("../pages/DetailBerita"));
const index = () => {
  return (
    <BrowserRouter>
      <QueryParamProvider adapter={ReactRouter6Adapter}>
        <ScrollToTop />
        <Layout>
          <Suspense fallback={<div className="w-[100vw] h-[100vh]"></div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pembayaran-wakaf" element={<PembayaranWakaf />} />
              <Route path="/tentang-alhambra" element={<TentangKami />} />
              <Route path="/berita-wakaf" element={<BeritaWakaf />} />
              <Route path="/berita-wakaf/:slug" element={<DetailBerita />} />
              <Route path="/kategori-wakaf" element={<Kategori />} />
              <Route path="/kategori-wakaf/:slug" element={<DetailWakaf />} />
              <Route path="/aset-wakaf" element={<AssetWakaf />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </QueryParamProvider>
    </BrowserRouter>
  );
};

export default index;
