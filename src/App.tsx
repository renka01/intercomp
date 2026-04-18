import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="glass max-w-2xl w-full p-12 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Background ambient glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-32 w-96 h-96 bg-blue-500/30 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center justify-center p-3 mb-8 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 backdrop-blur-md">
            <span className="text-sm font-semibold tracking-wider uppercase px-4">Internal Competition 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Ready to <span className="text-gradient">Innovate</span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Your high-performance React + TypeScript architecture powered by TailwindCSS v4. Build something extraordinary.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button 
              onClick={() => setCount((count) => count + 1)}
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-medium transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] active:scale-95 transform flex flex-col items-center"
            >
              <span className="text-sm opacity-80 uppercase tracking-wider mb-1">Interactions</span>
              <span className="text-2xl font-bold">{count}</span>
            </button>
            <a 
              href="https://tailwindcss.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-medium transition-all duration-300 active:scale-95 transform flex flex-col items-center border border-white/20"
            >
              <span className="text-sm opacity-80 uppercase tracking-wider mb-1">Framework</span>
              <span className="text-xl font-bold">Tailwind v4</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
