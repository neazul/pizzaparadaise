import { useState, useEffect } from "react";
import { Header, Footer } from "./components/Layout";
import * as S from "./components/Sections";
import { menu } from "./data";

const PAGES = [
  "home",
  "menu",
  "about",
  "offers",
  "gallery",
  "reviews",
  "contact",
];
const current = () => {
  const h = location.hash.slice(1);
  return PAGES.includes(h) ? h : "home";
};

export default function App() {
  const [page, setPage] = useState(current);
  const [cart, setCart] = useState(0);

  useEffect(() => {
    const onHash = () => {
      setPage(current());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const add = () => setCart((n) => n + 1);
  const views = {
    home: (
      <>
        <S.Hero />
        <S.MenuGrid
          items={menu.slice(0, 4)}
          onAdd={add}
          subtitle="A variety of pizzas to satisfy every craving!"
        >
          Our <span>Menu</span>
        </S.MenuGrid>
        <S.Promo />
        <S.Why />
        <S.Fresh />
        <S.Newsletter />
        <S.Craving />
      </>
    ),
    menu: (
      <>
        <S.Banner sub="A variety of pizzas to satisfy every craving!">
          Our <span>Menu</span>
        </S.Banner>
        <S.MenuGrid
          cols={4}
          onAdd={add}
          subtitle="Freshly baked, just for you!"
        >
          All <span>Pizzas</span>
        </S.MenuGrid>
        <S.Promo />
        <S.Craving />
      </>
    ),
    about: (
      <>
        <S.Banner sub="Good Food. Good Mood.">
          About <span>Us</span>
        </S.Banner>
        <S.About />
        <S.Fresh />
        <S.Why />
        <S.Craving />
      </>
    ),
    offers: (
      <>
        <S.Banner sub="More Pizza, More Savings!">
          Special <span>Offers</span>
        </S.Banner>
        <S.Offers />
        <S.Promo />
        <S.Newsletter />
      </>
    ),
    gallery: (
      <>
        <S.Banner sub="A glimpse of our delicious pizzas!">
          Pizza <span>Gallery</span>
        </S.Banner>
        <S.Gallery />
        <S.Craving />
      </>
    ),
    reviews: (
      <>
        <S.Banner sub="Real people. Real reviews.">
          Customer <span>Reviews</span>
        </S.Banner>
        <S.Reviews />
        <S.Newsletter />
      </>
    ),
    contact: (
      <>
        <S.Banner sub="We are here to help you.">
          Contact <span>Us</span>
        </S.Banner>
        <S.Contact />
        <S.Craving />
      </>
    ),
  };
  return (
    <>
      <Header page={page} cart={cart} />
      <main>{views[page]}</main>
      <Footer />
    </>
  );
}
