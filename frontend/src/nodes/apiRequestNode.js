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
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">URL</label>
        <AutoResizeTextInput
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Method</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>DELETE</option>
        </select>

        <label className="text-xs font-medium text-gray-600">Authentication</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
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
