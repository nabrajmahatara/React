import { useState } from "react";
import { Link } from "react-router-dom";
import SearchProducts from "../components/SearchProducts";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const products = [
    {
      id: 1,
      name: "Premium Headphones",
      price: "$89",
      description: "Immersive sound with comfortable all-day listening.",
      icon: "🎧",
      category: "Audio",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$129",
      description: "Track your activity, time, and notifications in style.",
      icon: "⌚",
      category: "Wearables",
    },
    {
      id: 3,
      name: "Wireless Speaker",
      price: "$69",
      description: "Powerful sound in a compact and elegant design.",
      icon: "🔊",
      category: "Audio",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: "$49",
      description: "Fast, precise, and comfortable for long gaming sessions.",
      icon: "🖱️",
      category: "Gaming",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$99",
      description: "Responsive mechanical switches with a premium feel.",
      icon: "⌨️",
      category: "Gaming",
    },
    {
      id: 6,
      name: "Laptop Stand",
      price: "$39",
      description: "Improve your workspace with a clean ergonomic design.",
      icon: "💻",
      category: "Accessories",
    },
    {
      id: 7,
      name: "Wireless Earbuds",
      price: "$79",
      description: "Compact earbuds with clear sound and long battery life.",
      icon: "🎵",
      category: "Audio",
    },
    {
      id: 8,
      name: "Web Camera",
      price: "$59",
      description: "Sharp video quality for meetings, streaming, and calls.",
      icon: "📷",
      category: "Accessories",
    },
    {
      id: 9,
      name: "Smart Lamp",
      price: "$45",
      description: "Modern lighting with adjustable brightness and style.",
      icon: "💡",
      category: "Home",
    },
  ];

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();

    return (
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search)
    );
  });

  const productsPerPage = 6;

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  function handleSearch(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            Our Collection
          </p>

          <h1 className="mt-2 text-3xl font-black">Products</h1>

          <p className="mt-2 text-sm text-[#4E5F70]">
            Find the perfect product for you.
          </p>
        </div>

        <SearchProducts
          searchTerm={searchTerm}
          onSearch={handleSearch}
          resultCount={filteredProducts.length}
          totalProducts={products.length}
        />

        {currentProducts.length === 0 ? (
          <div className="rounded-[30px] bg-[#C4D2E1] px-6 py-16 text-center shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
            <div className="text-5xl">🔎</div>

            <h2 className="mt-5 text-2xl font-black">No products found</h2>

            <p className="mt-2 text-sm text-[#4E5F70]">
              Try searching for another product or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {currentProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-[28px] bg-[#C4D2E1] p-5 shadow-[9px_9px_18px_#a6b3c0,-9px_-9px_18px_#e2f1ff]"
              >
                <div className="relative flex h-48 items-center justify-center rounded-[22px] bg-[#C4D2E1] text-7xl shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff]">
                  {product.icon}

                  <span className="absolute right-3 top-3 rounded-full bg-[#C4D2E1] px-3 py-1 text-[10px] font-bold text-[#4E5F70] shadow-[3px_3px_6px_#a6b3c0,-3px_-3px_6px_#e2f1ff]">
                    {product.category}
                  </span>
                </div>

                <div className="px-1 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-black">{product.name}</h2>

                    <span className="whitespace-nowrap text-base font-black text-[#4E5F70]">
                      {product.price}
                    </span>
                  </div>

                  <p className="mt-2 min-h-[42px] text-xs leading-5 text-[#4E5F70]">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.id}`}
                    className="mt-5 block rounded-2xl bg-[#C4D2E1] px-5 py-3.5 text-center text-sm font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all duration-150 active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
                  >
                    View Product →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-3">
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-11 w-11 rounded-xl bg-[#C4D2E1] text-sm font-bold ${
                    currentPage === page
                      ? "shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]"
                      : "shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff]"
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
