


export default function AboutPage() {
  return (
    <>
   

      <main className="bg-[#f7f5f1] pt-28">

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c5783c]">
              About HullPalace
            </p>

            <h1 className="mt-4 font-serif text-5xl leading-tight text-[#202a2f] md:text-6xl">
              We Help You
              <br />
              <span className="italic">Own Your Future.</span>
            </h1>

            <p className="mt-7 leading-8 text-gray-600">
              At HullPalace, we make land ownership easier by connecting
              buyers with carefully selected property opportunities in
              promising locations.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Whether you are looking for a place to build your dream home,
              start a business or make a long-term investment, our team is
              here to guide you through the process.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85"
              alt="Modern property"
              className="h-[500px] w-full object-cover"
            />
          </div>

        </section>

        <section className="bg-[#24352d] py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 text-center md:grid-cols-3 lg:px-8">

            <div>
              <h2 className="font-serif text-5xl">500+</h2>
              <p className="mt-2 text-white/60">Properties Listed</p>
            </div>

            <div>
              <h2 className="font-serif text-5xl">300+</h2>
              <p className="mt-2 text-white/60">Happy Clients</p>
            </div>

            <div>
              <h2 className="font-serif text-5xl">8+</h2>
              <p className="mt-2 text-white/60">Years Experience</p>
            </div>

          </div>
        </section>

      </main>

      
    </>
  );
}