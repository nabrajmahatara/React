import { Link } from "react-router-dom";
import { useState } from "react";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Premium Headphones",
      price: "$89",
      description: "Immersive sound with comfortable all-day listening.",
      icon: "🎧",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$129",
      description: "Track your activity, time, and notifications in style.",
      icon: "⌚",
    },
    {
      id: 3,
      name: "Wireless Speaker",
      price: "$69",
      description: "Powerful sound in a compact and elegant design.",
      icon: "🔊",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: "$49",
      description: "Fast, precise, and comfortable for long gaming sessions.",
      icon: "🖱️",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$99",
      description: "Responsive mechanical switches with a premium feel.",
      icon: "⌨️",
    },
    {
      id: 6,
      name: "Laptop Stand",
      price: "$39",
      description: "Improve your workspace with a clean ergonomic design.",
      icon: "💻",
    },
    {
      id: 7,
      name: "Wireless Earbuds",
      price: "$79",
      description: "Compact earbuds with clear sound and long battery life.",
      icon: "🎵",
    },
    {
      id: 8,
      name: "Web Camera",
      price: "$59",
      description: "Sharp video quality for meetings, streaming, and calls.",
      icon: "📷",
    },
    {
      id: 9,
      name: "Smart Lamp",
      price: "$45",
      description: "Modern lighting with adjustable brightness and style.",
      icon: "💡",
    },
  ];

  const productsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  return (
    <section className="min-h-screen bg-[#C4D2E1] px-6 py-16 text-[#2C3A47]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            Our Collection
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Featured Products
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#4E5F70]">
            Explore our carefully selected products, designed to combine
            functionality, comfort, and modern style.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {currentProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-[30px] bg-[#C4D2E1] p-5 shadow-[12px_12px_24px_#a6b3c0,-12px_-12px_24px_#e2f1ff]"
            >
              <div className="flex h-56 items-center justify-center rounded-[24px] bg-[#C4D2E1] text-7xl shadow-[inset_8px_8px_16px_#a6b3c0,inset_-8px_-8px_16px_#e2f1ff]">
                {product.icon}
              </div>

              <div className="px-2 pb-2 pt-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold">{product.name}</h3>

                  <span className="rounded-full bg-[#C4D2E1] px-4 py-2 text-sm font-bold shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff]">
                    {product.price}
                  </span>
                </div>

                <p className="mt-4 min-h-[48px] text-sm leading-6 text-[#4E5F70]">
                  {product.description}
                </p>

                <Link
                  to={`/products/${product.id}`}
                  className="mt-7 block w-full rounded-2xl bg-[#C4D2E1] px-6 py-4 text-center font-bold text-[#2C3A47] shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-all duration-150 active:translate-y-[2px] active:shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]"
                >
                  View Product
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center justify-center gap-4">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="rounded-2xl bg-[#C4D2E1] px-5 py-3 font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>

          <div className="flex gap-3">
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-12 w-12 rounded-2xl bg-[#C4D2E1] font-bold ${
                    currentPage === page
                      ? "shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
                      : "shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="rounded-2xl bg-[#C4D2E1] px-5 py-3 font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
