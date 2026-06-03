export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-2xl font-bold tracking-[0.35em]">
          BEPOSOFT
        </a>

        <div className="hidden gap-10 text-sm font-semibold md:flex">
          <a href="#services">Services</a>
          <a href="#partner">Partner with us</a>
          <a href="#team">Hire dedicated team</a>
          <a href="#projects">Works</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}