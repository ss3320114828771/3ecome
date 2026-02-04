// src/app/about/page.tsx
import PolyButton from "../components/PolyButton";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <section className="text-center mb-20 animate-fade-in">
          <span className="text-blue-600 font-black tracking-[0.3em] uppercase text-sm">Our Identity</span>
          <h1 className="text-7xl md:text-8xl font-black text-slate-900 mt-4 tracking-tighter">
            Visionary <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-rose-500">Design</span>
          </h1>
          <p className="mt-6 text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Sajid Store isn't just a marketplace; it's a digital gallery where high-performance 
            technology meets stunning natural aesthetics.
          </p>
        </section>

        {/* The Split Story Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-stretch mb-32">
          {/* Left: Image Side */}
          <div className="relative group">
            <div className="absolute inset-0 bg-linear-to-tr from-purple-600 to-blue-500 rounded-[4rem] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
            <div className="relative h-125 rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="/sajid.jpeg" 
                alt="Sajid Founder" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700" 
              />
            </div>
          </div>

          {/* Right: Content Side */}
          <div className="flex flex-col justify-center p-8 bg-white rounded-[4rem] shadow-xl border border-gray-100">
            <h2 className="text-4xl font-black mb-6 text-slate-800">The Sajid Philosophy</h2>
            <p className="text-gray-600 text-lg leading-loose mb-6">
              Founded on the principles of **Poly-Feature Architecture**, we believe that every 
              interaction should be a celebration of color and speed. Our mission is to bridge 
              the gap between complex TypeScript logic and beautiful, human-centric design.
            </p>
            <div className="flex gap-4">
              <div className="flex-1 p-6 bg-blue-50 rounded-3xl">
                <span className="block text-3xl font-black text-blue-600">99.9%</span>
                <span className="text-sm font-bold text-blue-400 uppercase">Uptime Rate</span>
              </div>
              <div className="flex-1 p-6 bg-purple-50 rounded-3xl">
                <span className="block text-3xl font-black text-purple-600">24/7</span>
                <span className="text-sm font-bold text-purple-400 uppercase">Innovation</span>
              </div>
            </div>
          </div>
        </section>

        {/* Poly-Colored Values Grid */}
        <section className="grid md:grid-cols-3 gap-8">
          <div className="p-10 bg-linear-to-br from-blue-600 to-blue-400 rounded-[3rem] text-white shadow-blue-200 shadow-2xl transform hover:-translate-y-2 transition">
            <h3 className="text-2xl font-black mb-4 uppercase">Modernity</h3>
            <p className="opacity-90 leading-relaxed">Utilizing the latest Next.js 14 features for instantaneous navigation and server-side excellence.</p>
          </div>

          <div className="p-10 bg-linear-to-br from-rose-600 to-pink-400 rounded-[3rem] text-white shadow-rose-200 shadow-2xl transform hover:-translate-y-2 transition delay-75">
            <h3 className="text-2xl font-black mb-4 uppercase">Stunning UI</h3>
            <p className="opacity-90 leading-relaxed">Advanced Tailwind CSS layouts that adapt beautifully to every device and screen size.</p>
          </div>

          <div className="p-10 bg-linear-to-br from-emerald-600 to-teal-400 rounded-[3rem] text-white shadow-emerald-200 shadow-2xl transform hover:-translate-y-2 transition delay-150">
            <h3 className="text-2xl font-black mb-4 uppercase">Reliability</h3>
            <p className="opacity-90 leading-relaxed">Robust TypeScript foundations ensuring an error-free shopping environment for every client.</p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-32 text-center p-20 bg-slate-900 rounded-[5rem] shadow-3xl">
          <h2 className="text-5xl font-black text-white mb-8">Ready to see our collections?</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <PolyButton text="Go To Shop" variant="orange" />
            <PolyButton text="Contact Sajid" variant="purple" />
          </div>
        </section>

      </div>
    </main>
  );
}