import React from "react";
import Typography from "../components/Typography/Typography";
import tentangKamiData from "../data/about";
import { Helmet } from "react-helmet-async";

const TentangKami = () => {
  const { tentangKamiText, visiMisiText } = tentangKamiData;
  return (
    <>
      <Helmet>
        <title>Tentang Kami</title>
        <meta
          name="description"
          content="Al Hambra memulai ikhtiar nya dengan mendirikan GAMACollege pada tahun 1990 yang membimbing siswa-siswi untuk mengeluarkan potensi"
        />
        <link rel="canonical" href="/tentang-alhambra" />
      </Helmet>
      <section className="md:pt-[3rem] pb-[5rem] bg-white">
        <article className="text-justify container maxWidth">
          <Typography variant="h3" type="bold" color="primary-40" className="text-2xl leading-8">
            {tentangKamiText.title}
          </Typography>
          <Typography
            variant="h4"
            color="primary-40"
            type="semibold"
            className="pt-3 md:pt-4 text-lg leading-6"
          >
            {tentangKamiText?.sejarahInformasi}
          </Typography>
          <Typography
            variant="body3"
            color="neutral-50"
            type="normal"
            className="pt-2 text-xs leading-5"
          >
            {tentangKamiText?.content}
            <br />
            <br />
            {tentangKamiText?.content1}
            <br />
            <br />
            {tentangKamiText?.content2}
            <br />
            <br />
            {tentangKamiText?.content3}
            <br />
            <br />
            {tentangKamiText?.content4}
            <br />
            <br />
            {tentangKamiText?.content5}
          </Typography>

          <Typography
            variant="h4"
            color="primary-40"
            type="semibold"
            className="pt-3 md:pt-6 text-lg leading-6"
          >
            Visi dan Misi
          </Typography>
          <Typography variant="h5" color="primary-40" className="pt-3 md:pt-4 text-base">
            visi
          </Typography>
          <Typography
            variant="body3"
            color="neutral-50"
            type="normal"
            className="md:pt-4 text-xs leading-5"
          >
            {visiMisiText?.visi}
          </Typography>
          <Typography variant="h5" color="primary-40" className="pt-3 md:pt-4 text-base">
            Misi
          </Typography>
          <ol className="pl-[1rem] md:pt-4 md:text-sm text-neutral-50 text-xs leading-5">
            <li>
              Menciptakan sistem tata kelola dana wakaf yang professional, transparan dan amanah
              berbasis pada penggunaan teknologi informasi.
            </li>
            <li>
              Membangun sistem edukasi wakaf yang sistematis sehingga mampu menumbuhkan kesadaran
              umat untuk menjadikan wakaf sebagai ibadah yang bermanfaat secara konkrit dan
              berkesinambungan
            </li>
            <li>
              Mengelola Wakaf secara Produktif yang memberikan nilai tambah bagi kesejahteraan ummat
            </li>
          </ol>
          <Typography
            variant="h4"
            color="primary-40"
            type="semibold"
            className=" pt-3 md:pt-6 text-lg"
          >
            Pengurus Wakaf
          </Typography>
          <Typography
            variant="h5"
            color="primary-40"
            type="medium"
            className="pt-3 md:pt-4 text-base"
          >
            Struktur Pengelola
          </Typography>
          <div className="pt-3">
            <Typography
              variant="body1"
              color="neutral-50"
              type="medium"
              className="text-xs leading-5 uppercase"
            >
              PEMBINA YAYASAN
            </Typography>
            <Typography color="neutral-50" variant="body3" className="text-xs leading-5">
              Am Iqbal Perawangi
            </Typography>
          </div>
          <div className="pt-3">
            <Typography
              variant="body1"
              color="neutral-50"
              type="medium"
              className="text-xs leading-5 uppercase"
            >
              Dewan Pengawas Yayasan
            </Typography>
            <Typography color="neutral-50" variant="body2" className="text-xs leading-5">
              Andi Muhammad Shaifullah, S. Sas <br />
              Dr. Andi Mohammad Alfian <br />
              Andi Ahmad Fadhil
            </Typography>
          </div>
          <div className="pt-3">
            <Typography
              variant="body1"
              color="neutral-50"
              type="medium"
              className="text-xs leading-5 uppercase"
            >
              PENGURUS YAYASAN
            </Typography>
            <div>
              <Typography
                color="neutral-50"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Ketua Yayasan:&nbsp;
                <span className="text-sm font-normal">
                  Dr. dr. A. M. Luthfi Parewangi, SpPD-KGEH.
                </span>
              </Typography>
              <Typography
                color="neutral-50"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Sekretaris Yayasan:&nbsp;
                <span className="text-sm font-normal">Andi Muflihah Chaerati</span>
              </Typography>
              <Typography
                color="neutral-50"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Bendahara Yayasan:&nbsp;
                <span className="text-sm font-normal">dr. Andi Uswatun Hasanah</span>
              </Typography>
            </div>
          </div>
          <div className="pt-3">
            <Typography
              variant="body1"
              color="neutral-50"
              type="medium"
              className="text-xs leading-5 uppercase"
            >
              BADAN WAKAF AL HAMBRA
            </Typography>
            <div>
              <Typography
                color="text02"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Ketua Badan Wakaf Al Hambra:&nbsp;
                <span className="text-sm font-normal">Andi Ahmad Fauzan, ST., MBA</span>
              </Typography>
              <Typography
                color="text02"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Sekretaris Badan Wakaf Al Hambra:&nbsp;
                <span className="text-sm font-normal">Andi Indriani Rahmi, ST</span>
              </Typography>
              <Typography
                color="neutral-50"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Bendahara Badan Wakaf Al Hambra:&nbsp;
                <span className="text-sm font-normal">Andi Nur Izzatul Mukminah ST., MT</span>
              </Typography>
              <Typography
                color="neutral-50"
                variant="body2"
                type="medium"
                className="text-xs leading-5"
              >
                Penanggung Jawab Operasional:&nbsp;
                <span className="text-sm font-normal">A. Edlan Tri Novryadi</span>
              </Typography>
            </div>
          </div>
        </article>
      </section>
    </>
  );
};
export default TentangKami;
