import { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { CheckCircle2, XCircle, X, Loader2 } from "lucide-react";

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Unable to analyze pipeline");
      }

      setResult(data);
      setIsModalOpen(true);
    } catch (error) {
      setError(error.message || "Unable to analyze pipeline");
      setIsModalOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center py-4 px-5">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="group relative inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-vs-500 to-vs-600 px-8 py-3 text-sm font-semibold text-white shadow-vs-lg transition-all duration-200 hover:from-vs-600 hover:to-vs-700 hover:shadow-vs-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing Pipeline…
            </>
          ) : (
            <>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Submit Pipeline
            </>
          )}
          <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-fade-in">
          <div className="relative w-[380px] max-w-[90vw] rounded-2xl border border-[#e5e2f0] bg-white shadow-vs-xl animate-scale-in">
            <div className="h-1 rounded-t-2xl bg-gradient-to-r from-vs-400 via-vs-500 to-vs-600" />

            <div className="flex items-center justify-between px-5 pt-4 pb-3">
              <h3 className="text-base font-bold text-[#1a1528]">
                Pipeline Analysis
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-[#6b6585] transition-colors hover:bg-vs-50 hover:text-vs-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-5 pb-5">
              {error ? (
                <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
                  <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                  <div>
                    <p className="text-sm font-semibold text-red-700">Error</p>
                    <p className="mt-0.5 text-sm text-red-600">{error}</p>
                  </div>
                </div>
              ) : result ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-vs-100 bg-vs-50/50 p-3.5 text-center">
                      <p className="text-2xl font-bold text-vs-600">
                        {result.num_nodes}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6585]">
                        Nodes
                      </p>
                    </div>
                    <div className="rounded-xl border border-vs-100 bg-vs-50/50 p-3.5 text-center">
                      <p className="text-2xl font-bold text-vs-600">
                        {result.num_edges}
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6585]">
                        Edges
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg border border-[#e5e2f0] px-3.5 py-2.5">
                      <span className="text-sm font-medium text-[#1a1528]">
                        Valid Pipeline
                      </span>
                      {result.is_valid_pipeline ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 border border-emerald-100">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 border border-red-100">
                          <XCircle className="h-3.5 w-3.5" />
                          No
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-[#e5e2f0] px-3.5 py-2.5">
                      <span className="text-sm font-medium text-[#1a1528]">
                        Directed Acyclic Graph
                      </span>
                      {result.is_dag ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 border border-emerald-100">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600 border border-red-100">
                          <XCircle className="h-3.5 w-3.5" />
                          No
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#6b6585]">No analysis received.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
