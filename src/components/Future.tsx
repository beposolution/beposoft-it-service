import Image from "next/image";

export default function Future() {
  return (
    <section
      id="partner"
      className="relative overflow-hidden bg-gradient-to-r from-black via-blue-950/40 to-black px-6 py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
        <div className="relative h-80 overflow-hidden ">
          <Image
            src="/images/future/future-beposoft2.jpg"
            alt="Future Beposoft"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-4xl font-light">
            FUTURE <span className="text-blue-500">BEPOSOFT</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-white/80">
            We are not just a tech company. We bring together developers,
            designers, marketers and creative thinkers to build better digital
            products for businesses.
          </p>

          <button className="mt-10 rounded-full border border-white/20 px-8 py-4 transition hover:border-blue-500 hover:text-blue-400">
            Explore More →
          </button>
        </div>
      </div>
    </section>
  );
}