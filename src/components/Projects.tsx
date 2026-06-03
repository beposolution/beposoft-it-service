import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-4xl font-light">Recent Projects.</h2>

        <div className="flex gap-4">
          <button className="h-12 w-12 rounded-full border border-white/20">
            ←
          </button>

          <button className="h-12 w-12 rounded-full border border-white/20">
            →
          </button>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((item) => (
          <div key={item.title} className="group">
            <div className="relative h-80 overflow-hidden bg-white/5">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <p className="mt-4 text-sm text-blue-400">{item.category}</p>

            <h3 className="text-2xl">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}