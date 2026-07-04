// apiRequestNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Send } from "lucide-react";

export const ApiRequestNode = ({ id, data }) => {
  const [url, setUrl] = useState(
    data?.url || "https://api.example.com/endpoint",
  );
  const [method, setMethod] = useState(data?.method || "GET");

  return (
    <BaseNode
      id={id}
      label="API Request"
      Icon={Send}
      inputs={[{ id: "in", label: "In" }]}
      outputs={[{ id: "out", label: "Response" }]}
      width={320}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">URL</label>
        <input
          className="px-2 py-1 border rounded text-sm"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <label className="text-xs text-gray-600">Method</label>
        <select
          className="px-2 py-1 border rounded text-sm"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default ApiRequestNode;
