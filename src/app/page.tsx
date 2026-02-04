// src/app/page.tsx
import Navbar from './components/Navbar'; // Adjusted path to ensure it finds the file
import PolyButton from './components/PolyButton'; // Adjusted path

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-gradient-x">
          <h1 className="text-7xl font-black leading-tight text-slate-900">
            Premium <br /> 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">
              Poly-Featured
            </span> 
            <br /> Experience
          </h1>
          <p className="mt-6 text-gray-500 text-xl max-w-lg">
            Curated style and high-end digital architecture by Sajid. Merging modern 
            minimalism with explosive colors.
          </p>
          <div className="mt-10 flex flex-wrap">
            <PolyButton text="Explore" variant="blue" />
            <PolyButton text="Collections" variant="purple" />
          </div>
        </div>

        {/* Floating Image Gallery */}
        <div className="relative h-150 flex items-center justify-center">
          <div className="absolute top-0 left-0 w-64 h-80 rounded-[3rem] overflow-hidden shadow-2xl animate-float">
            <img src="/sajid.jpeg" className="w-full h-full object-cover" alt="Sajid" />
          </div>
          <div className="absolute bottom-0 right-0 w-64 h-80 rounded-[3rem] overflow-hidden shadow-2xl animate-float [animation-delay:2s]">
            <img src="/n1.jpeg" className="w-full h-full object-cover" alt="Fashion" />
          </div>
          <div className="w-48 h-48 bg-linear-to-tr from-yellow-400 to-orange-500 rounded-full blur-3xl opacity-30 animate-pulse" />
        </div>
      </section>

      {/* E-commerce Articles */}
      <section className="bg-white py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="border-l-8 border-blue-600 pl-8 mb-16">
            <h2 className="text-4xl font-bold mb-4">The Evolution of Modern Retail</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Introduction: In the digital age, an e-commerce platform is more than a store—it is a brand's digital soul. 
              Our "Poly-Featured" approach ensures that every pixel serves a purpose, from the rapid-load Next.js 
              framework to the stunning Tailwind-driven animations that guide the user's eye.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">Stunning Aesthetics</h3>
              <p className="text-gray-500">
                We utilize natural imagery and high-contrast gradients to create a visual hierarchy 
                that keeps customers engaged and decreases bounce rates.
              </p>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-orange-600 mb-4">Advanced Animation</h3>
              <p className="text-gray-500">
                Smooth transitions and floating elements create a premium feel, signaling to 
                the customer that they are interacting with a high-quality, professional brand.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}