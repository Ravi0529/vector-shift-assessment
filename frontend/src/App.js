import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div className="min-h-screen bg-[#f8f7fc] font-sans flex flex-col">
      <header className="glass-strong sticky top-0 z-50 border-b border-[#e5e2f0]">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-vs-500 to-vs-600 shadow-vs-md">
              <svg
                className="h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#1a1528]">
                Vector<span className="text-vs-500">Shift</span>
              </h1>
              <p className="text-[11px] font-medium leading-none text-[#6b6585]">
                Pipeline Builder
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-vs-100 bg-vs-50 px-3 py-1 text-xs font-medium text-vs-600 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
              Ready
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </main>
    </div>
  );
}

export default App;
