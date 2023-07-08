import React, { useState } from "react";
import { AutoComplete, Input } from "antd";
import useSearch from "../api/search";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import "../styles/main.scss";

const Search = () => {
  const [wordEntered, setWordEntered] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");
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
      .map((item) => ({
        value: item.id.toString(),
        label: (
          <div className="flex">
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
    setOptions(filteredOptions);
  };

  const onSelect = (value, option) => {
    const selectedId = parseInt(value);
    const selectedItem = dataSearch.find((item) => item.id === selectedId);
    if (selectedItem) {
      setSelectedTitle(selectedItem.title);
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
      const selectedItem = dataSearch.find((item) => item.title === wordEntered);
      if (selectedItem) {
        navigate(`/kategori-wakaf/${selectedItem.id}`, {
          state: {
            query: selectedItem.title,
          },
        });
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
          dropdownMatchSelectWidth={400}
          dropdownStyle={{ position: "fixed" }}
          style={{ width: 250 }}
          bordered={false}
          showSearch={true}
        >
          <Input
            size="large"
            prefix={<FiSearch className="text-text03" />}
            onChange={(e) => setWordEntered(e.target.value)}
            placeholder="Cari Program Wakaf"
            value={selectedTitle !== "" ? selectedTitle : wordEntered}
          />
        </AutoComplete>
      </form>
    </div>
  );
};

export default Search;
