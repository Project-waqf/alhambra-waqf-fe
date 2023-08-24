import React, { useMemo } from "react";
import Typography from "../components/Typography/Typography";
import CardBeritaHome from "../components/Cards/CardBeritaHome";
import useNewsSingleById from "../api/beritaSingleById";
import useNewsSingle from "../api/news";
import { useParams } from "react-router-dom";
import parser from "html-react-parser";

export default function DetailBerita() {
  let { slug } = useParams();
  const { newsSingle } = useNewsSingle();
  const { data: newsById, loading: newsLoading } = useNewsSingleById(slug);

  const outputText = useMemo(() => {
    const body = newsById?.body || "";
    return parser(body);
  }, [newsById?.body]);
  return (
    <section className="md:pt-[3rem] pb-[5rem] bg-whiteBg h-full">
      <div className="container maxWidth ">
        <div className="">
          <img
            src={newsById?.picture}
            alt="news-img"
            className="object-cover max-w-full aspect-video object-center rounded-xl"
          />
        </div>

        <article className="pt-5">
          <Typography
            variant="h3"
            type="medium"
            color="neutral-60"
            className="capitalize text-base"
          >
            {newsById?.title}
          </Typography>
          <div className="py-4">
            <Typography
              type="normal"
              variant="body3"
              color="neutral-40"
              className="text-[10px] leading-4"
            >
              {newsById?.created_at}
            </Typography>
          </div>
          <div className="text-justify">
            <Typography
              variant="body2"
              color="neutral-50"
              type="normal"
              className="text-xs leading-5 break-words"
            >
              {outputText}
            </Typography>
          </div>
        </article>
        <section className="pt-6 md:mt-20 ">
          <Typography type="medium" variant="h4" color="neutral-60" className="text-base leading-6">
            Berita Lainnya
          </Typography>
          <div className="pt-6 grid md:grid-cols-2 md:gap-14 gap-6">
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
        </section>
      </div>
    </section>
  );
}
