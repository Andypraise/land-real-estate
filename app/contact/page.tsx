
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <>


      <main className="bg-[#f7f5f1] pt-28">

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c5783c]">
              Contact Us
            </p>

            <h1 className="mt-3 font-serif text-5xl text-[#202a2f] md:text-6xl">
              Lets Find Your
              <br />
              <span className="italic">Next Property.</span>
            </h1>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">

            <div className="rounded-3xl bg-white p-8 shadow-sm">

              <h2 className="font-serif text-3xl">
                Send us a message
              </h2>

              <form className="mt-8 space-y-5">

                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none focus:border-[#d99052]"
                />

                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none focus:border-[#d99052]"
                />

                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-xl border border-gray-200 px-5 py-4 outline-none focus:border-[#d99052]"
                />

                <textarea
                  placeholder="Tell us what you're looking for..."
                  rows={5}
                  className="w-full resize-none rounded-xl border border-gray-200 px-5 py-4 outline-none focus:border-[#d99052]"
                />

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#24352d] px-6 py-4 font-medium text-white transition hover:bg-[#17221c]"
                >
                  Send Enquiry
                </button>

              </form>
            </div>

            <div>

              <div className="space-y-6">

                <div className="flex gap-4">
                  <div className="rounded-xl bg-[#eadccf] p-4">
                    <MapPin />
                  </div>

                  <div>
                    <h3 className="font-semibold">Our Office</h3>
                    <p className="mt-1 text-gray-500">
                      Aba, Abia State, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-xl bg-[#eadccf] p-4">
                    <Phone />
                  </div>

                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="mt-1 text-gray-500">
                      +234 800 000 0000
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-xl bg-[#eadccf] p-4">
                    <Mail />
                  </div>

                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="mt-1 text-gray-500">
                      hello@hullpalace.com
                    </p>
                  </div>
                </div>

              </div>

              <div className="mt-10 overflow-hidden rounded-3xl">
                <iframe
                  src="https://www.google.com/maps?q=Aba,Abia,Nigeria&output=embed"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="HullPalace location"
                />
              </div>

            </div>

          </div>

        </section>

      </main>

      
    </>
  );
}