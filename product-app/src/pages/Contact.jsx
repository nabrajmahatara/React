export default function Contact() {
  return (
    <main className="min-h-screen bg-[#C4D2E1] px-5 py-8 font-sans text-[#2C3A47] md:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="mb-8 rounded-[32px] bg-[#C4D2E1] px-7 py-9 text-center shadow-[10px_10px_22px_#a6b3c0,-10px_-10px_22px_#e2f1ff] md:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4E5F70]">
            Get In Touch
          </p>

          <h1 className="mt-3 text-3xl font-black md:text-4xl">Let's talk.</h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#4E5F70]">
            Have a question, suggestion, or need help? Send us a message and
            we'll get back to you as soon as possible.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-6">
            <div className="rounded-[26px] bg-[#C4D2E1] p-6 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4D2E1] text-xl shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                  📧
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5A6B7C]">
                    Email
                  </p>

                  <p className="mt-1 text-sm font-bold">hello@example.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] bg-[#C4D2E1] p-6 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4D2E1] text-xl shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                  📞
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5A6B7C]">
                    Phone
                  </p>

                  <p className="mt-1 text-sm font-bold">+977 9800000000</p>
                </div>
              </div>
            </div>

            <div className="rounded-[26px] bg-[#C4D2E1] p-6 shadow-[8px_8px_16px_#a6b3c0,-8px_-8px_16px_#e2f1ff]">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4D2E1] text-xl shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff]">
                  📍
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5A6B7C]">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-bold">Kathmandu, Nepal</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-[#C4D2E1] p-6 shadow-[10px_10px_20px_#a6b3c0,-10px_-10px_20px_#e2f1ff] md:p-8">
            <h2 className="text-2xl font-black">Send us a message</h2>

            <p className="mt-2 text-sm text-[#4E5F70]">
              Fill out the form below and we'll be in touch.
            </p>

            <form className="mt-7 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Your Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-3.5 text-sm text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-3.5 text-sm text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What is this about?"
                  className="w-full rounded-2xl bg-[#C4D2E1] px-5 py-3.5 text-sm text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold text-[#4E5F70]">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-2xl bg-[#C4D2E1] px-5 py-4 text-sm text-[#2C3A47] outline-none shadow-[inset_5px_5px_10px_#a6b3c0,inset_-5px_-5px_10px_#e2f1ff] placeholder:text-[#71808F]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#C4D2E1] px-6 py-4 text-sm font-bold shadow-[7px_7px_14px_#a6b3c0,-7px_-7px_14px_#e2f1ff] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 active:shadow-[inset_6px_6px_12px_#a6b3c0,inset_-6px_-6px_12px_#e2f1ff]"
              >
                Send Message →
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
