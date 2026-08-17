import { Link } from "react-router-dom";

export default function Home() {
  const products = [
    {
      name: "Premium Headphones",
      price: "$89",
      icon: "🎧",
    },
    {
      name: "Smart Watch",
      price: "$129",
      icon: "⌚",
    },
    {
      name: "Wireless Speaker",
      price: "$69",
      icon: "🔊",
    },
    {
      name: "Gaming Mouse",
      price: "$49",
      icon: "🖱️",
    },
  ];

  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="grid overflow-hidden rounded-[32px] bg-[#C4D2E1] shadow-[10px_10px_22px_#a6b3c0,-10px_-10px_22px_#e2f1ff] lg:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col justify-center px-7 py-8 md:px-10 md:py-10">
            <span className="mb-3 w-fit rounded-full bg-[#C4D2E1] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#4E5F70] shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff]">
              Welcome Back
            </span>

            <h1 className="max-w-xl text-3xl font-black leading-tight md:text-4xl">
              Discover products
              <span className="block text-[#4E5F70]">made for you.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-[#4E5F70] md:text-base">
              Explore our collection of premium products and find everything you
              need in one simple shopping experience.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="rounded-2xl bg-[#C4D2E1] px-6 py-3.5 text-sm font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
              >
                Explore Products →
              </Link>

              <Link
                to="/cart"
                className="rounded-2xl bg-[#C4D2E1] px-6 py-3.5 text-sm font-bold text-[#4E5F70] shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] transition-all duration-150 active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]"
              >
                View Cart
              </Link>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="h-full rounded-[26px] bg-[#C4D2E1] p-6 shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff]">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5A6B7C]">
                    Store Overview
                  </p>

                  <h2 className="mt-2 text-2xl font-black">This Month</h2>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-[#C4D2E1] p-4 shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5A6B7C]">
                      Products
                    </p>

                    <p className="mt-2 text-2xl font-black">1,248</p>
                  </div>

                  <div className="rounded-2xl bg-[#C4D2E1] p-4 shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#5A6B7C]">
                      Sales
                    </p>

                    <p className="mt-2 text-2xl font-black">$42.8k</p>
                  </div>
                </div>

                <Link
                  to="/products"
                  className="mt-6 flex items-center justify-between rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-bold shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] transition-all active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]"
                >
                  <span>Browse Catalog</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#4E5F70]">
                Handpicked For You
              </p>

              <h2 className="mt-1 text-2xl font-black">Featured Products</h2>
            </div>

            <Link
              to="/products"
              className="hidden rounded-xl bg-[#C4D2E1] px-4 py-2 text-xs font-bold text-[#4E5F70] shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff] active:shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff] sm:block"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.name}
                className="rounded-[26px] bg-[#C4D2E1] p-4 shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex h-36 items-center justify-center rounded-[20px] bg-[#C4D2E1] text-6xl shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]">
                  {product.icon}
                </div>

                <div className="px-1 pb-1 pt-4">
                  <h3 className="truncate text-sm font-extrabold">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#4E5F70]">
                      {product.price}
                    </span>

                    <Link
                      to="/products"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C4D2E1] font-bold shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff] transition-all active:shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff]"
                    >
                      →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center justify-between gap-5 rounded-[26px] bg-[#C4D2E1] px-7 py-5 text-center shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff] sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4E5F70]">
              Start Shopping
            </p>

            <h2 className="mt-1 text-xl font-black">
              Find your next favorite product.
            </h2>
          </div>

          <Link
            to="/products"
            className="shrink-0 rounded-2xl bg-[#C4D2E1] px-6 py-3 text-sm font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
          >
            Shop Now →
          </Link>
        </section>
      </div>
    </main>
  );
}
