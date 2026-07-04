import { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginTop: "16px",
        }}
      >
        <button type="button" onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-80 rounded-lg bg-white p-4 shadow-xl">
            <h3 className="text-lg font-semibold text-purple-700">
              Pipeline Analysis
            </h3>
            <div className="mt-3 space-y-2 text-sm text-gray-700">
              {error ? (
                <p className="text-red-600">{error}</p>
              ) : result ? (
                <>
                  <p>
                    <strong>Nodes:</strong> {result.num_nodes}
                  </p>
                  <p>
                    <strong>Edges:</strong> {result.num_edges}
                  </p>
                  <p>
                    <strong>Valid pipeline:</strong>{" "}
                    {result.is_valid_pipeline ? "Yes" : "No"}
                  </p>
                  <p>
                    <strong>DAG:</strong> {result.is_dag ? "Yes" : "No"}
                  </p>
                </>
              ) : (
                <p>No analysis received.</p>
              )}
            </div>
            <div className="mt-4 flex justify-end">
              <button type="button" onClick={() => setIsModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
