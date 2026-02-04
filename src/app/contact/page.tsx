import PolyButton from "../components/PolyButton";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <section className="mb-16 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter">
            GET IN <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-500">TOUCH</span>
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl">
            Have a question about Sajid’s exclusive collections? Our team is 
            available 24/7 to provide professional support.
          </p>
        </section>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Side: Contact Information Cards */}
          <div className="space-y-6">
            <div className="p-8 bg-white rounded-[3rem] shadow-xl border border-gray-100 transform hover:scale-[1.02] transition-transform">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-blue-600 rounded-full animate-pulse" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 uppercase italic">Email Us</h3>
              <p className="text-gray-500 font-medium text-lg">support@sajidstore.com</p>
            </div>

            <div className="p-8 bg-white rounded-[3rem] shadow-xl border border-gray-100 transform hover:scale-[1.02] transition-transform">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-emerald-600 rounded-sm rotate-45" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 uppercase italic">WhatsApp</h3>
              <p className="text-gray-500 font-medium text-lg">+123 456 7890 (Direct Line)</p>
            </div>

            {/* Natural Image Placement */}
            <div className="h-64 rounded-[3.5rem] overflow-hidden shadow-2xl relative group">
              <img 
                src="/sss.jpeg" 
                alt="Nature Backdrop" 
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-bold tracking-widest uppercase">Global Headquarters</p>
              </div>
            </div>
          </div>

          {/* Right Side: Advanced Animated Form */}
          <div className="bg-slate-900 rounded-[4rem] p-10 md:p-16 shadow-2xl relative overflow-hidden">
            {/* Background Poly-Light Decoration */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full" />

            <form className="relative z-10 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-black text-blue-400 uppercase tracking-widest ml-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Sajid Khan"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 ring-blue-500/50 transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-blue-400 uppercase tracking-widest ml-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="sajid@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 ring-blue-500/50 transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-blue-400 uppercase tracking-widest ml-2">Your Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help you today?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 ring-blue-500/50 transition resize-none"
                />
              </div>

              <div className="pt-4">
                <PolyButton text="Send Message" variant="orange" />
              </div>
            </form>
          </div>
        </div>

        {/* Footer Brand Logo */}
        <div className="mt-32 text-center opacity-20 hover:opacity-100 transition duration-500">
           <h2 className="text-9xl font-black text-slate-900 tracking-tighter select-none">SAJID</h2>
        </div>
      </div>
    </main>
  );
}