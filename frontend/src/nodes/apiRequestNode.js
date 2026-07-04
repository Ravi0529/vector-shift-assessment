// apiRequestNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Globe } from "lucide-react";

export const ApiRequestNode = ({ id, data }) => {
  const [url, setUrl] = useState(
    data?.url || "https://api.example.com/endpoint",
  );
  const [method, setMethod] = useState(data?.method || "GET");
  const [authType, setAuthType] = useState(data?.authType || "None");

  return (
    <BaseNode
      id={id}
      label="API Request"
      Icon={Globe}
      inputs={[{ id: "body", label: "Body" }]}
      outputs={[{ id: "response", label: "Response" }]}
      width={320}
    >
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          URL
        </label>
        <AutoResizeTextInput
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Method
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
        </select>

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Authentication
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={authType}
          onChange={(e) => setAuthType(e.target.value)}
        >
          <option value="None">None</option>
          <option value="Bearer Token">Bearer Token</option>
          <option value="API Key">API Key</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default ApiRequestNode;
