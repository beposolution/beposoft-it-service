import { blogs } from "@/data/blogs";

export default function Blog() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-12 flex items-center justify-between">
        <h2 className="text-4xl font-light">Insights from Beposoft</h2>

        <button className="rounded-full bg-white/5 px-6 py-3 text-sm">
          View All ↗
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {blogs.map((item) => (
          <div
            key={item.title}
            className="grid gap-8 border border-white/10 p-8 md:grid-cols-2"
          >
            <div className="h-52 bg-gradient-to-br from-gray-700 to-gray-950" />

            <div>
              <p className="text-sm uppercase tracking-widest text-white/50">
                {item.date}
              </p>

              <h3 className="mt-5 text-2xl leading-snug">{item.title}</h3>

              <button className="mt-8 rounded bg-white/10 px-5 py-3 text-sm">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}