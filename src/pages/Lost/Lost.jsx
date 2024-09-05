import React, { useState, useEffect } from "react";
import "./Lost.css";
import Background2 from "../../components/Background/Background2";
import { FaSearch } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import LostPlus from "../../assets/images/Plus.png";
import { getLost } from "../../apis/axios";

const Lost = () => {
  const [lostItems, setLostItems] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLostItems = async () => {
      try {
        const data = await getLost();
        setLostItems(data.lostItems);
      } catch (error) {
        console.error("분실물 불러오기 오류:", error);
      }
    };
    fetchLostItems();
  }, []);

  const onChange = (e) => {
    setSearch(e.target.value);
  };

  // Filtered lost items based on search input
  const filteredLostItems = lostItems.filter(
    (item) =>
      item.ItemName.toLowerCase().includes(search.toLowerCase()) ||
      item.FoundIn.toLowerCase().includes(search.toLowerCase())
  );

  const handleClickMain = () => {
    navigate("/host");
  };

  return (
    <div className="lostMain">
      <Background2 />
      <div className="lostTitle">
        분실물 <IoIosArrowBack onClick={handleClickMain} className="lostIcon" />
      </div>
      <div className="lostSearch">
        <input
          type="text"
          className="lostSearch2"
          value={search}
          onChange={onChange}
          placeholder="검색어를 입력하세요"
        />
        <FaSearch className="lostIcon2" />
      </div>
      <div className="lostItemsContainer">
        {filteredLostItems.length > 0 ? (
          filteredLostItems.map((item) => (
            <div className="item1" key={item.ItemID}>
              {item.Image && item.Image.ImageURL && (
                <img
                  src={item.Image.ImageURL}
                  alt={item.ItemName}
                  className="lostImg"
                />
              )}
              <div className="title-wrapper">
                <p className="bigTitle">{item.ItemName}</p>
                <p className="smallTitle">{item.FoundIn}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="noResults">검색 결과가 없습니다.</div> // No results message
        )}
      </div>

      <Link to="/lostplus" className="Lost_plus">
        <img className="LostPlus" src={LostPlus} alt="분실물 추가" />
      </Link>
    </div>
  );
};

export default Lost;
