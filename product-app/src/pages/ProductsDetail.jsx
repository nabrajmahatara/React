import { Link, useParams } from "react-router-dom";

export default function ProductsDetail() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Premium Headphones",
      price: "$89",
      description:
        "Immersive sound with comfortable all-day listening. Built for music, work, travel, and entertainment.",
      icon: "🎧",
      category: "Audio",
      rating: "4.8",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$129",
      description:
        "Track your activity, time, notifications, and daily performance with a modern smart watch.",
      icon: "⌚",
      category: "Wearables",
      rating: "4.7",
    },
    {
      id: 3,
      name: "Wireless Speaker",
      price: "$69",
      description:
        "Powerful wireless sound in a compact design. Perfect for home, parties, travel, and outdoor use.",
      icon: "🔊",
      category: "Audio",
      rating: "4.6",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: "$49",
      description:
        "Fast, precise, and comfortable gaming mouse designed for accuracy and long gaming sessions.",
      icon: "🖱️",
      category: "Gaming",
      rating: "4.9",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      price: "$99",
      description:
        "Responsive mechanical switches with a premium feel, perfect for gaming, programming, and everyday use.",
      icon: "⌨️",
      category: "Gaming",
      rating: "4.8",
    },
    {
      id: 6,
      name: "Laptop Stand",
      price: "$39",
      description:
        "A clean and ergonomic laptop stand designed to improve your workspace and viewing position.",
      icon: "💻",
      category: "Accessories",
      rating: "4.5",
    },
    {
      id: 7,
      name: "Wireless Earbuds",
      price: "$79",
      description:
        "Compact wireless earbuds with clear sound, comfortable fit, and long-lasting battery life.",
      icon: "🎵",
      category: "Audio",
      rating: "4.7",
    },
    {
      id: 8,
      name: "Web Camera",
      price: "$59",
      description:
        "Sharp and reliable video quality for meetings, streaming, online classes, and video calls.",
      icon: "📷",
      category: "Accessories",
      rating: "4.6",
    },
    {
      id: 9,
      name: "Smart Lamp",
      price: "$45",
      description:
        "Modern smart lighting with adjustable brightness and a stylish design for your workspace or room.",
      icon: "💡",
      category: "Home",
      rating: "4.5",
    },
  ];

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#C4D2E1] px-6 text-[#2C3A47]">
        <div className="rounded-[30px] bg-[#C4D2E1] p-10 text-center shadow-[10px_10px_22px_#a6b3c0,-10px_-10px_22px_#e2f1ff]">
          <h1 className="text-3xl font-black">Product Not Found</h1>

          <p className="mt-3 text-[#4E5F70]">
            The product you are looking for does not exist.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-block rounded-2xl bg-[#C4D2E1] px-6 py-3 font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
          >
            ← Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/products"
          className="mb-6 inline-flex rounded-xl bg-[#C4D2E1] px-4 py-2 text-sm font-bold text-[#4E5F70] shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff] active:shadow-[inset_3px_3px_6px_#a6b3c0,inset_-3px_-3px_6px_#e2f1ff]"
        >
          ← Back to Products
        </Link>

        <section className="grid gap-8 rounded-[32px] bg-[#C4D2E1] p-6 shadow-[10px_10px_22px_#a6b3c0,-10px_-10px_22px_#e2f1ff] md:p-8 lg:grid-cols-2">
          <div className="flex min-h-[400px] items-center justify-center rounded-[28px] bg-[#C4D2E1] text-9xl shadow-[inset_8px_8px_16px_#a6b3c0,inset_-8px_-8px_16px_#e2f1ff]">
            {product.icon}
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-5 flex items-center gap-4">
              <span className="rounded-full bg-[#C4D2E1] px-4 py-2 text-xs font-bold text-[#4E5F70] shadow-[4px_4px_8px_#a6b3c0,-4px_-4px_8px_#e2f1ff]">
                {product.category}
              </span>

              <span className="text-sm font-bold text-[#4E5F70]">
                ★ {product.rating}
              </span>
            </div>

            <h1 className="text-3xl font-black md:text-4xl">{product.name}</h1>

            <p className="mt-3 text-2xl font-black text-[#4E5F70]">
              {product.price}
            </p>

            <p className="mt-6 max-w-lg text-sm leading-7 text-[#4E5F70]">
              {product.description}
            </p>

            <div className="my-7 h-px bg-[#a6b3c0]" />

            <div>
              <p className="mb-3 text-sm font-bold">Quantity</p>

              <div className="flex w-fit items-center gap-5 rounded-2xl bg-[#C4D2E1] px-5 py-3 shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                <button className="text-xl font-bold">−</button>

                <span className="min-w-5 text-center font-bold">1</span>

                <button className="text-xl font-bold">+</button>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <button className="flex-1 rounded-2xl bg-[#C4D2E1] px-6 py-4 font-bold shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-all duration-150 active:shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]">
                Add to Cart
              </button>

              <button className="flex-1 rounded-2xl bg-[#C4D2E1] px-6 py-4 font-bold text-[#4E5F70] shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all duration-150 active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                Buy Now
              </button>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-[24px] bg-[#C4D2E1] p-5 text-center shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff]">
            <div className="text-2xl">🚚</div>
            <h3 className="mt-2 font-bold">Fast Delivery</h3>
            <p className="mt-1 text-xs text-[#4E5F70]">
              Quick and reliable shipping.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#C4D2E1] p-5 text-center shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff]">
            <div className="text-2xl">🔒</div>
            <h3 className="mt-2 font-bold">Secure Payment</h3>
            <p className="mt-1 text-xs text-[#4E5F70]">
              Your payment is protected.
            </p>
          </div>

          <div className="rounded-[24px] bg-[#C4D2E1] p-5 text-center shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff]">
            <div className="text-2xl">↩️</div>
            <h3 className="mt-2 font-bold">Easy Returns</h3>
            <p className="mt-1 text-xs text-[#4E5F70]">
              Simple and hassle-free returns.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
