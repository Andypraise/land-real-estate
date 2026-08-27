import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f5f3ef]">

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 lg:px-8">

        <div className="md:col-span-2">
          <Link
            href="/"
            className="text-2xl font-semibold text-[#1e292d]"
          >
            HULL<span className="font-light">PALACE</span>
          </Link>

          <p className="mt-5 max-w-md text-sm leading-7 text-gray-500">
            Helping individuals, families and businesses find verified land
            and property opportunities for a better future.
          </p>
        </div>

        <div>
          <h4 className="font-semibold">Explore</h4>

          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-500">
            <Link href="/">Home</Link>
            <Link href="/properties">Properties</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>

          <div className="mt-5 space-y-3 text-sm text-gray-500">
            <p>Aba, Abia State, Nigeria</p>
            <p>+234 800 000 0000</p>
            <p>hello@hullpalace.com</p>
          </div>
        </div>

      </div>

      <div className="border-t border-black/10 px-6 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} HullPalace. All rights reserved.
      </div>

    </footer>
  );
}