export default function Cart() {
  return (
    <section className="min-h-screen bg-[#C4D2E1] px-6 py-20 text-[#2C3A47]">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            Shopping Cart
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">Your Cart</h1>

          <p className="mx-auto mt-4 max-w-xl text-[#4E5F70]">
            Review your selected products before completing your purchase.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <div className="rounded-[30px] bg-[#C4D2E1] p-5 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff]">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[24px] bg-[#C4D2E1] text-5xl shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff]">
                  🎧
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-bold">Premium Headphones</h2>

                  <p className="mt-2 text-[#4E5F70]">$89.00 each</p>

                  <div className="mt-5 flex w-fit items-center gap-5 rounded-2xl bg-[#C4D2E1] px-4 py-2 shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                    <button className="font-bold">−</button>
                    <span className="font-bold">1</span>
                    <button className="font-bold">+</button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                  <p className="text-xl font-bold">$89.00</p>

                  <button className="rounded-xl bg-[#C4D2E1] px-4 py-2 text-sm font-bold text-[#4E5F70] shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]">
                    Remove
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#C4D2E1] p-5 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff]">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[24px] bg-[#C4D2E1] text-5xl shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff]">
                  ⌚
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-bold">Smart Watch</h2>

                  <p className="mt-2 text-[#4E5F70]">$129.00 each</p>

                  <div className="mt-5 flex w-fit items-center gap-5 rounded-2xl bg-[#C4D2E1] px-4 py-2 shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                    <button className="font-bold">−</button>
                    <span className="font-bold">2</span>
                    <button className="font-bold">+</button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                  <p className="text-xl font-bold">$258.00</p>

                  <button className="rounded-xl bg-[#C4D2E1] px-4 py-2 text-sm font-bold text-[#4E5F70] shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]">
                    Remove
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#C4D2E1] p-5 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff]">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-[24px] bg-[#C4D2E1] text-5xl shadow-[inset_7px_7px_14px_#a6b3c0,inset_-7px_-7px_14px_#e2f1ff]">
                  🔊
                </div>

                <div className="flex-1">
                  <h2 className="text-xl font-bold">Wireless Speaker</h2>

                  <p className="mt-2 text-[#4E5F70]">$69.00 each</p>

                  <div className="mt-5 flex w-fit items-center gap-5 rounded-2xl bg-[#C4D2E1] px-4 py-2 shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                    <button className="font-bold">−</button>
                    <span className="font-bold">1</span>
                    <button className="font-bold">+</button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                  <p className="text-xl font-bold">$69.00</p>

                  <button className="rounded-xl bg-[#C4D2E1] px-4 py-2 text-sm font-bold text-[#4E5F70] shadow-[5px_5px_10px_#a6b3c0,-5px_-5px_10px_#e2f1ff] active:shadow-[inset_4px_4px_8px_#a6b3c0,inset_-4px_-4px_8px_#e2f1ff]">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="h-fit rounded-[30px] bg-[#C4D2E1] p-7 shadow-[12px_12px_24px_#a6b3c0,-12px_-12px_24px_#e2f1ff]">
            <h2 className="text-2xl font-bold">Order Summary</h2>

            <div className="my-7 space-y-5">
              <div className="flex justify-between text-[#4E5F70]">
                <span>Subtotal</span>
                <span className="font-bold text-[#2C3A47]">$416.00</span>
              </div>

              <div className="flex justify-between text-[#4E5F70]">
                <span>Shipping</span>
                <span className="font-bold text-[#2C3A47]">$10.00</span>
              </div>

              <div className="h-px bg-[#a6b3c0]" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>$426.00</span>
              </div>
            </div>

            <button className="w-full rounded-2xl bg-[#C4D2E1] px-6 py-4 font-bold shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-all duration-150 active:translate-y-[2px] active:shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]">
              Proceed to Checkout
            </button>

            <button className="mt-4 w-full rounded-2xl bg-[#C4D2E1] px-6 py-4 font-bold text-[#4E5F70] shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
