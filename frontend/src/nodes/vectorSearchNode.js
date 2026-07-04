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
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">Collection Name</label>
        <AutoResizeTextInput
          value={collectionName}
          onChange={(e) => setCollectionName(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Top K</label>
        <input
          type="number"
          min={1}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={topK}
          onChange={(e) => setTopK(Number(e.target.value))}
        />

        <label className="text-xs font-medium text-gray-600">Similarity Metric</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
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
