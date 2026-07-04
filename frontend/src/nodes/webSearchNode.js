// webSearchNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Search } from "lucide-react";

export const WebSearchNode = ({ id, data }) => {
  const [engine, setEngine] = useState(data?.engine || "Google");
  const [maxResults, setMaxResults] = useState(data?.maxResults || 10);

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
        <label className="text-xs font-medium text-gray-600">Search Provider</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={engine}
          onChange={(e) => setEngine(e.target.value)}
        >
          <option value="Google">Google</option>
          <option value="Tavily">Tavily</option>
          <option value="SerpAPI">SerpAPI</option>
          <option value="Bing">Bing</option>
        </select>

        <label className="text-xs font-medium text-gray-600">Max Results</label>
        <input
          type="number"
          min={1}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={maxResults}
          onChange={(e) => setMaxResults(Number(e.target.value))}
        />
      </div>
    </BaseNode>
  );
};

export default WebSearchNode;
