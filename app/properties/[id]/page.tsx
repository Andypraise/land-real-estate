import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties } from "@/data/properties";
import { CheckCircle2, MapPin, Ruler } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PropertyDetails({ params }: PageProps) {
  const { id } = await params;

  const property = properties.find((item) => item.id === id);

  if (!property) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-4xl">Property Not Found</h1>

            <Link
              href="/properties"
              className="mt-5 inline-block rounded-full bg-[#d99052] px-6 py-3 text-white"
            >
              Back to Properties
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#f7f5f1] pt-28">

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

          <div className="overflow-hidden rounded-3xl">
            <img
              src={property.image}
              alt={property.title}
              className="h-[450px] w-full object-cover md:h-[600px]"
            />
          </div>

          <div className="grid gap-12 py-12 lg:grid-cols-[1.5fr_0.7fr]">

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#c5783c]">
                {property.type}
              </p>

              <h1 className="mt-3 font-serif text-5xl text-[#202a2f]">
                {property.title}
              </h1>

              <div className="mt-4 flex items-center gap-2 text-gray-500">
                <MapPin size={18} />
                {property.location}
              </div>

              <p className="mt-8 max-w-2xl leading-8 text-gray-600">
                {property.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-xl bg-white p-4"
                  >
                    <CheckCircle2
                      size={19}
                      className="text-[#c5783c]"
                    />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-3xl bg-[#24352d] p-7 text-white">
              <p className="text-sm text-white/60">Property Price</p>

              <h2 className="mt-2 text-3xl font-semibold">
                {property.price}
              </h2>

              <div className="my-6 h-px bg-white/10" />

              <div className="flex items-center gap-3">
                <Ruler size={18} />
                {property.size}
              </div>

              <Link
                href="/contact"
                className="mt-7 block rounded-full bg-[#d99052] px-6 py-4 text-center font-medium transition hover:bg-[#c47b3e]"
              >
                Enquire About Property
              </Link>
            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}