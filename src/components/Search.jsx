import React, { useEffect, useState } from "react";

import { AutoComplete, Input } from "antd";
import useSearch from "../api/search";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import "../styles/main.scss";
const Search = () => {
  const [loading, setLoading] = useState(false);
  const [wordEntered, setWordEntered] = useState("");
  const [option, setOption] = useState([]);
  const { data: dataSearch, searchLoading } = useSearch(wordEntered);
  const navigate = useNavigate();

  const searchResult = async (query) => {
    return dataSearch
      ?.filter((item) => {
        return query.toLocaleLowerCase() === ""
          ? item
          : item.title.toLocaleLowerCase().includes(query.toLocaleLowerCase());
      })
      .map((item) => ({
        value: item.title,
        label: (
          <div className="flex ">
            <div className="h-[4.5rem] w-[8rem]">
              <img
                alt={`program-${item.category}`}
                src={item.picture}
                className="h-[4.5rem] w-[8rem] object-cover rounded-xl "
              />
            </div>
            <div className="w-[300px] bg-pink ml-2">
              <span hidden={false} className="ellipsis">
                {item.title}
              </span>
            </div>
          </div>
        ),
      }));
  };

  const handleSearch = async (value) => {
    if (value) {
      const results = await searchResult(value);
      setOption(results);
    } else {
      setOption([]);
    }
  };
  const onSelect = (title) => {
    const selectedItem = dataSearch.find((item) => item.title === title);
    if (selectedItem) {
      navigate(`/kategori-wakaf/${selectedItem.id}`, {
        state: {
          query: selectedItem.title,
        },
      });
    }
  };
  const onHandleSearch = (e) => {
    e.preventDefault();
    if (wordEntered.trim() !== "") {
      navigate(`/kategori-wakaf/${id}`, {
        state: {
          query: wordEntered,
        },
      });
    }
  };
  return (
    <div className="search">
      <form onSubmit={onHandleSearch}>
        <AutoComplete
          onSearch={handleSearch}
          options={option}
          onSelect={onSelect}
          dropdownMatchSelectWidth={400}
          style={{ width: 250 }}
          bordered={false}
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
