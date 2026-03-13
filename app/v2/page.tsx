export default function VersionTwo() {
  return (
    <main
      className="min-h-screen bg-[#fdfdfc] text-black flex flex-col items-center justify-center p-8 relative"
      style={{
        backgroundImage:
          'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="w-full flex justify-between p-6 absolute top-0 font-mono text-sm border-b border-black font-bold uppercase tracking-widest bg-white/80">
        <div>Apex.</div>
        <div className="flex gap-6">
          <span>Manifesto</span>
          <span>Tools</span>
          <span>Pricing</span>
        </div>
      </div>

      <div className="max-w-4xl text-center space-y-8 relative z-10 bg-[#fdfdfc] p-12 border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mt-16">
        <span className="bg-red-600 text-white text-xs font-bold tracking-widest uppercase px-3 py-1">
          No More Assumptions
        </span>
        <h1 className="text-6xl md:text-8xl font-serif font-black leading-none">
          Building Blind
          <br />
          <span className="text-red-600">Breaks</span> Products.
        </h1>
        <p className="text-gray-600 text-xl max-w-2xl mx-auto font-mono">
          Apex gives your product team real-time behavioral data. Every feature
          you ship is backed by evidence, not opinions.
        </p>
        <div className="flex gap-6 justify-center items-center pt-8">
          <button className="bg-black text-white px-8 py-4 font-mono font-bold hover:bg-gray-800 uppercase flex items-center gap-2">
            Start Free Trial →
          </button>
          <a
            href="#"
            className="font-mono font-bold underline decoration-2 underline-offset-4 hover:text-red-600"
          >
            Read the manifesto
          </a>
        </div>
      </div>
    </main>
  );
}
