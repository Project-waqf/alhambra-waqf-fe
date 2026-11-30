import React, { useState } from "react";
import { AutoComplete, Input } from "antd";
import useSearch from "../../api/search";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import slugify from "slugify";
import * as ReactResponsive from "react-responsive";
const { useMediaQuery } = ReactResponsive;
import "./Search.scss";
import ImageWithFallback from "../ImageWithFallback/ImageWithFallback";

const Search = () => {
  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  const [wordEntered, setWordEntered] = useState("");

  const [options, setOptions] = useState([]);
  const { data: dataSearch } = useSearch();
  const navigate = useNavigate();

  const handleSearch = async (value, valueTitle) => {
    setWordEntered(value);
    if (value.trim() === "") {
      setOptions([]);
      return;
    }

    const filteredOptions = dataSearch
      ?.filter((item) => item.title.toLowerCase().includes(value.toLowerCase()))
      .map((item, i) => ({
        value: item.id.toString(),
        label: (
          <div className="flex" key={i}>
            <div className="md:h-[4.5rem] md:w-[8rem] h-[3rem] w-[5rem]">
              <ImageWithFallback
                alt={`program-${item.category}`}
                fallbackSrc="https://watchdiana.fail/blog/wp-content/themes/koji/assets/images/default-fallback-image.png"
                src={item.picture}
                className="aspect-video max-w-[100%] object-center object-cover rounded-lg md:rounded-xl "
              />
            </div>
            <div className="w-[300px] ml-2">
              <span hidden={false} className="ellipsis break-words capitalize text-neutral-60">
                {item.title}
              </span>
            </div>
          </div>
        ),
      }));
    setOptions(filteredOptions);
  };

  const onSelect = (value, option) => {
    const selectedId = parseInt(value);
    const selectedItem = dataSearch.find((item) => item.id === selectedId);
    const convertTitle = selectedItem.title.replace("-", "_");
    const slug = slugify(convertTitle);
    if (selectedItem) {
      setWordEntered(selectedItem.title);
      navigate(`/kategori-wakaf/${slug}`, {});
    }
  };

  const onHandleSearch = (e) => {
    e.preventDefault();
    if (wordEntered.trim() !== "") {
      const selectedItem = dataSearch.find((item) => item.title === wordEntered);
      const convertTitle = selectedItem.title.replace("-", "_");
      const slug = slugify(convertTitle);
      if (selectedItem) {
        navigate(`/kategori-wakaf/${slug}`, {});
      }
    }
  };

  return (
    <div className="search">
      <form onSubmit={onHandleSearch}>
        <AutoComplete
          onSearch={handleSearch}
          options={options}
          onSelect={onSelect}
          dropdownMatchSelectWidth={isMobile ? 350 : 400}
          dropdownStyle={
            isMobile ? { left: "10px", position: "fixed" } : { right: 0, position: "fixed" }
          }
          style={isMobile ? null : { width: 250 }}
          bordered={false}
          showSearch={true}
          value={wordEntered}
        >
          <Input
            size="large"
            prefix={<FiSearch className="text-text03" />}
            onChange={(e) => setWordEntered(e.target.value)}
            placeholder="Cari Program Wakaf"
          />
        </AutoComplete>
      </form>
    </div>
  );
};

export default Search;
