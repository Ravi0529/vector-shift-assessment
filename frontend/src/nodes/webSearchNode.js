// webSearchNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Search } from "lucide-react";

export const WebSearchNode = ({ id, data }) => {
  const [engine, setEngine] = useState(data?.engine || "google");
  const [topK, setTopK] = useState(data?.topK || 3);

  return (
    <BaseNode
      id={id}
      label="Web Search"
      Icon={Search}
      inputs={[{ id: "query", label: "Query" }]}
      outputs={[{ id: "results", label: "Results" }]}
      width={320}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Engine</label>
        <select
          className="px-2 py-1 border rounded text-sm"
          value={engine}
          onChange={(e) => setEngine(e.target.value)}
        >
          <option value="google">Google</option>
          <option value="bing">Bing</option>
          <option value="ddg">DuckDuckGo</option>
        </select>

        <label className="text-xs text-gray-600">Top K</label>
        <input
          type="number"
          min={1}
          className="px-2 py-1 border rounded text-sm"
          value={topK}
          onChange={(e) => setTopK(Number(e.target.value))}
        />
      </div>
    </BaseNode>
  );
};

export default WebSearchNode;
