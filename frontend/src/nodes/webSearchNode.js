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
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Search Provider
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={engine}
          onChange={(e) => setEngine(e.target.value)}
        >
          <option value="Google">Google</option>
          <option value="Tavily">Tavily</option>
          <option value="SerpAPI">SerpAPI</option>
          <option value="Bing">Bing</option>
        </select>

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Max Results
        </label>
        <input
          type="number"
          min={1}
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={maxResults}
          onChange={(e) => setMaxResults(Number(e.target.value))}
        />
      </div>
    </BaseNode>
  );
};

export default WebSearchNode;
