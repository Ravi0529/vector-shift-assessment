// knowledgeNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Book } from "lucide-react";

export const KnowledgeNode = ({ id, data }) => {
  const [source, setSource] = useState(data?.source || "internal");

  return (
    <BaseNode
      id={id}
      label="Knowledge"
      Icon={Book}
      inputs={[{ id: "query", label: "Query" }]}
      outputs={[{ id: "answer", label: "Answer" }]}
      width={300}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Source</label>
        <select
          className="px-2 py-1 border rounded text-sm"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        >
          <option value="internal">Internal</option>
          <option value="external">External</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default KnowledgeNode;
