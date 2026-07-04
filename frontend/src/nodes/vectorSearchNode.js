import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Database } from "lucide-react";

export const VectorSearchNode = ({ id, data }) => {
  const [collectionName, setCollectionName] = useState(
    data?.collectionName || "knowledge-base",
  );
  const [topK, setTopK] = useState(data?.topK || 5);
  const [similarityMetric, setSimilarityMetric] = useState(
    data?.similarityMetric || "Cosine",
  );

  return (
    <BaseNode
      id={id}
      label="Vector Search"
      inputs={[{ id: "query", label: "Query" }]}
      outputs={[{ id: "documents", label: "Documents" }]}
      width={330}
      Icon={Database}
    >
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Collection Name
        </label>
        <AutoResizeTextInput
          value={collectionName}
          onChange={(e) => setCollectionName(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Top K
        </label>
        <input
          type="number"
          min={1}
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={topK}
          onChange={(e) => setTopK(Number(e.target.value))}
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Similarity Metric
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={similarityMetric}
          onChange={(e) => setSimilarityMetric(e.target.value)}
        >
          <option value="Cosine">Cosine</option>
          <option value="Dot Product">Dot Product</option>
          <option value="Euclidean">Euclidean</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default VectorSearchNode;
