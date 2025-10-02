import { Outlet } from "react-router";
import { Header } from "../components/Header/Header";
import { useEffect, useState } from "react";
import { allCards } from "../constants";

export const Layout = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);

  const handleSearch = (e) => setSearch(e.target.value);
  const handleClick = () => {
    const lowValue = search.toLowerCase();
    setProducts(
      allCards.filter(
        (item) =>
          item.title.toLowerCase().includes(lowValue) ||
          item.price === Number(lowValue)
      )
    );
  };

  useEffect(() => {
    setProducts(allCards);
  }, []);

  return (
    <>
      <Header></Header>
      <main className="main">
        <section className="search">
          <div className="container">
            <div className="search__box">
              <input type="text" value={search} onChange={handleSearch} />
              <button
                className="search__btn btn btn--primary"
                onClick={handleClick}
              >
                <img
                  className="search__icon"
                  src="/image/icons/search.svg"
                  alt="search"
                />
                <span className="search__search">Найти</span>
              </button>
            </div>
          </div>
        </section>
        <Outlet context={{ products }} />
      </main>
    </>
  );
};
