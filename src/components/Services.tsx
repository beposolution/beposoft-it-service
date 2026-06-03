import Image from "next/image";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-28">
      <h2 className="text-4xl font-light">
        Our <span className="text-blue-500">Services</span>
      </h2>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {services.map((item) => (
          <div
            key={item.title}
            className="overflow-hidden border border-white/15 bg-black transition-all duration-300 hover:border-blue-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-light text-blue-500">
                {item.title}
              </h3>

              <p className="mt-5 leading-8 text-white/80">
                {item.description}
              </p>

              <button className="mt-8 font-semibold text-blue-400 transition hover:text-blue-300">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}