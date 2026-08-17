export default function ProductForm() {
  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            Product Management
          </p>

          <h1 className="mt-2 text-3xl font-black">Add New Product</h1>

          <p className="mt-2 text-sm text-[#4E5F70]">
            Add a new product to your store catalog.
          </p>
        </div>

        <form className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-[30px] bg-[#C4D2E1] p-6 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff]">
            <h2 className="text-lg font-black">Product Image</h2>

            <p className="mt-1 text-xs text-[#4E5F70]">
              Add an image to showcase your product.
            </p>

            <div className="mt-6 flex h-80 items-center justify-center rounded-[26px] bg-[#C4D2E1] text-7xl shadow-[inset_8px_8px_16px_#a6b3c0,inset_-8px_-8px_16px_#e2f1ff]">
              📦
            </div>

            <label className="mt-6 block cursor-pointer rounded-2xl bg-[#C4D2E1] px-5 py-4 text-center text-sm font-bold shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
              Upload Product Image
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </section>

          <section className="rounded-[30px] bg-[#C4D2E1] p-6 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff] md:p-8">
            <h2 className="text-lg font-black">Product Information</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                  Product Name
                </label>

                <input
                  type="text"
                  placeholder="Enter product name"
                  className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Price
                  </label>

                  <input
                    type="number"
                    placeholder="89.00"
                    className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Category
                  </label>

                  <select className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                    <option>Audio</option>
                    <option>Gaming</option>
                    <option>Wearables</option>
                    <option>Accessories</option>
                    <option>Home</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                  Description
                </label>

                <textarea
                  rows="5"
                  placeholder="Describe your product..."
                  className="w-full resize-none rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Stock
                  </label>

                  <input
                    type="number"
                    placeholder="100"
                    className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Rating
                  </label>

                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="4.8"
                    className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm font-medium text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-3 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-[#C4D2E1] px-6 py-4 text-sm font-bold shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]"
                >
                  Add Product
                </button>

                <button
                  type="reset"
                  className="rounded-2xl bg-[#C4D2E1] px-6 py-4 text-sm font-bold text-[#4E5F70] shadow-[6px_6px_12px_#a6b3c0,-6px_-6px_12px_#e2f1ff] transition-all active:shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]"
                >
                  Clear
                </button>
              </div>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}
