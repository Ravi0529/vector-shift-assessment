import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Search } from "lucide-react";

export const VectorSearchNode = ({ id, data }) => {
  const [query, setQuery] = useState(data?.query || "");
  const [topK, setTopK] = useState(data?.topK || 3);

  return (
    <BaseNode
      id={id}
      label="Vector Search"
      inputs={[{ id: "query", label: "Query" }]}
      outputs={[{ id: "results", label: "Results" }]}
      width={320}
      Icon={Search}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Query</label>
        <AutoResizeTextInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <label className="text-xs text-gray-600">Top K</label>
        <input
          type="number"
          min={1}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={topK}
          onChange={(e) => setTopK(Number(e.target.value))}
        />
      </div>
    </BaseNode>
  );
};

export default VectorSearchNode;
