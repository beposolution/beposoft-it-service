export default function Footer() {
  return (
    <footer id="contact" className="mx-auto max-w-7xl px-6 py-28">
      <div className="mb-20 rounded-2xl border border-white/15 p-10 text-center">
        <h2 className="text-4xl font-light">
          Designing your <span className="text-blue-500">Digital Future</span> 🚀
        </h2>
      </div>

      <div className="grid gap-14 md:grid-cols-5">
        <div>
          <h3 className="mb-6 text-xl font-bold">Company</h3>
          <p>About</p>
          <p className="mt-4">Services</p>
          <p className="mt-4">Career</p>
          <p className="mt-4">Contact</p>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Services</h3>
          <p>Technology Services</p>
          <p className="mt-4">Startup Support</p>
          <p className="mt-4">Digital Marketing</p>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Useful Links</h3>
          <p>Blog</p>
          <p className="mt-4">Partner with us</p>
          <p className="mt-4">Works</p>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Social</h3>
          <p>LinkedIn</p>
          <p className="mt-4">Facebook</p>
          <p className="mt-4">Instagram</p>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Say Hello</h3>
          <p>hello@beposoft.com</p>
          <p className="mt-4">+91 892 170 8606</p>
        </div>
      </div>

      <div className="mt-20 border-t border-white/10 pt-8 text-center text-sm text-white/60">
        Beposoft © 2026. All rights reserved.
      </div>
    </footer>
  );
}