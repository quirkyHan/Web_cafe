import { useEffect, useState } from "react";
import { useMenu } from "../hooks/MenuEasy.jsx";

function Menu() {
  const { menu, loading } = useMenu();

  if (loading) return <p>loading</p>;

  return (
    <main className="flex-1 bg-latte-50 min-h-screen">
      <section className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-espresso-900">Menu</h1>
        <p className="text-lg font-medium text-caramel-600 mb-8">
          Semua makanan dan minuman disini, dibuat penuh dengan cinta😍💖
        </p>

        <div className="grid grid-cols-4 gap-6 hover:cursor-pointer">
          {menu.map((data) => (
            <article
              key={data.id}
              className="bg-cream rounded-lg overflow-hidden border border-oatmilk shadow-sm">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={data.image}
                  alt={data.name}
                  className={`w-full h-full object-cover object-center ${
                    !data.available ? "opacity-50 grayscale" : ""
                  }`}
                />
                {!data.available && (
                  <span className="absolute top-3 right-3 bg-espresso-800 text-latte-100 text-xs font-medium px-2 py-1 rounded">
                    Habis
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-espresso-900">
                  {data.name}
                </h2>
                <p className="text-base font-bold text-caramel-600">
                  Rp {data.price.toLocaleString("id-ID")}
                </p>
                <p className="text-sm text-mochaccino line-clamp-2">
                  {data.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Menu;
