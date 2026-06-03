export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28">
      <div className="absolute left-0 top-24 h-[700px] w-[700px] rounded-full bg-blue-900/20 blur-[120px]" />

      <div className="relative text-center">
        <h1 className="text-6xl font-light leading-tight md:text-8xl">
          Designing Your
          <br />
          <span className="bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
            Digital Future
          </span>
        </h1>
      </div>
    </section>
  );
}