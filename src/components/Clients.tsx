import { clients } from "@/data/clients";

export default function Clients() {
  return (
    <section
      id="about"
      className="mx-auto grid max-w-7xl gap-16 px-6 py-28 md:grid-cols-2"
    >
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
          Since from 2015
        </p>

        <h2 className="mt-6 text-4xl font-light">Our Clients</h2>

        <p className="mt-5 max-w-xl leading-8 text-white/80">
          Explore our clients&apos; experiences and discover our trusted support
          every step of the way.
        </p>

        <div className="mt-12 flex gap-16 border-t border-white/10 pt-12">
          <div>
            <h3 className="text-5xl">10+</h3>
            <p className="mt-2 text-white/70">Happy Clients</p>
          </div>

          <div>
            <h3 className="text-5xl">25+</h3>
            <p className="mt-2 text-white/70">Projects Completed</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {clients.map((item) => (
          <div
            key={item}
            className="flex h-40 items-center justify-center border border-white/15 text-white/70"
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}