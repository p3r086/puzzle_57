export default function VersionThree() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col font-serif">
      <nav className="w-full flex justify-between items-center p-8 border-b border-white/10 text-xs tracking-[0.2em] uppercase">
        <div className="font-bold text-white flex items-center gap-3">
          <span className="w-3 h-3 bg-red-800 rounded-sm"></span>
          APEX ATELIER
        </div>
        <div className="hidden md:flex gap-12 text-gray-500">
          <a href="#" className="hover:text-white transition-colors">
            Signal
          </a>
          <a href="#" className="hover:text-white transition-colors">
            System
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Proof
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Pricing
          </a>
        </div>
        <button className="border border-white/20 px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all">
          Start Trial
        </button>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-12">
        <h1 className="text-5xl md:text-7xl font-light tracking-wide opacity-90 text-white">
          Clarity in the Noise.
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed font-sans font-light">
          Elevate your product intuition with pristine behavioral signals.
          Designed for the modern craftsman building the next generation of
          software.
        </p>
      </div>
    </main>
  );
}
