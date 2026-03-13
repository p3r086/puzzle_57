export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-8 font-sans">
      <div className="max-w-4xl text-center space-y-8">
        <span className="inline-block text-teal-400 text-sm font-bold tracking-widest uppercase bg-teal-900/30 px-4 py-2 rounded-full border border-teal-800">
          ✦ Now with AI-Powered Insights
        </span>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-tight">
          Stop guessing.
          <br />
          <span className="text-teal-400">Start knowing</span>
          <br />
          what users want.
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto">
          Apex gives your product team real-time behavioral data — so every
          feature you ship is backed by evidence, not assumptions.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button className="bg-teal-400 text-black px-8 py-4 rounded-md font-bold hover:bg-teal-300 transition-colors">
            Start Free - No Card Required
          </button>
          <button className="px-8 py-4 rounded-md font-bold border border-gray-700 hover:bg-gray-800 transition-colors">
            See how it works
          </button>
        </div>
      </div>
    </main>
  );
}
