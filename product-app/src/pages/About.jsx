export default function About() {
  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[32px] bg-[#C4D2E1] px-7 py-10 text-center shadow-[10px_10px_22px_#a6b3c0,-10px_-10px_22px_#e2f1ff] md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            About Us
          </p>

          <h1 className="mt-3 text-3xl font-black md:text-4xl">
            Simple shopping.
            <span className="block text-[#4E5F70]">Better experience.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#4E5F70] md:text-base">
            We believe shopping should be simple, comfortable, and enjoyable.
            Our goal is to bring quality products together with a clean and
            effortless shopping experience.
          </p>
        </section>

        <section className="grid gap-7 md:grid-cols-2">
          <div className="rounded-[28px] bg-[#C4D2E1] p-7 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C4D2E1] text-2xl shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
              🎯
            </div>

            <h2 className="text-xl font-black">Our Mission</h2>

            <p className="mt-3 text-sm leading-7 text-[#4E5F70]">
              Our mission is to make finding and purchasing great products
              easier. We focus on quality, simplicity, and creating an
              experience that feels natural from browsing to checkout.
            </p>
          </div>

          <div className="rounded-[28px] bg-[#C4D2E1] p-7 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C4D2E1] text-2xl shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
              ✨
            </div>

            <h2 className="text-xl font-black">Our Vision</h2>

            <p className="mt-3 text-sm leading-7 text-[#4E5F70]">
              We want to build a modern shopping platform where customers can
              discover useful products, make confident decisions, and enjoy a
              smooth experience across every device.
            </p>
          </div>
        </section>

        <section className="rounded-[28px] bg-[#C4D2E1] p-7 shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff] md:p-9">
          <div className="mb-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#4E5F70]">
              What We Offer
            </p>

            <h2 className="mt-2 text-2xl font-black">Built around you</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[22px] bg-[#C4D2E1] p-6 text-center shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff]">
              <div className="text-3xl">🛍️</div>

              <h3 className="mt-3 font-bold">Quality Products</h3>

              <p className="mt-2 text-xs leading-5 text-[#4E5F70]">
                Carefully selected products made to deliver value and quality.
              </p>
            </div>

            <div className="rounded-[22px] bg-[#C4D2E1] p-6 text-center shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff]">
              <div className="text-3xl">⚡</div>

              <h3 className="mt-3 font-bold">Simple Experience</h3>

              <p className="mt-2 text-xs leading-5 text-[#4E5F70]">
                Easy navigation and a straightforward shopping experience.
              </p>
            </div>

            <div className="rounded-[22px] bg-[#C4D2E1] p-6 text-center shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff]">
              <div className="text-3xl">🤝</div>

              <h3 className="mt-3 font-bold">Customer First</h3>

              <p className="mt-2 text-xs leading-5 text-[#4E5F70]">
                Everything we do is designed with our customers in mind.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] bg-[#C4D2E1] px-7 py-7 text-center shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
          <h2 className="text-2xl font-black">Thank you for being here.</h2>

          <p className="mx-auto mt-2 max-w-xl text-sm text-[#4E5F70]">
            We're excited to help you discover your next favorite product.
          </p>
        </section>
      </div>
    </main>
  );
}
