// jsonParserNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Braces } from "lucide-react";

export const JsonParserNode = ({ id, data }) => {
  const [path, setPath] = useState(data?.path || "$.user.name");
  const [outputType, setOutputType] = useState(data?.outputType || "String");

  return (
    <BaseNode
      id={id}
      label="JSON Parser"
      Icon={Braces}
      inputs={[{ id: "json", label: "JSON" }]}
      outputs={[{ id: "value", label: "Value" }]}
      width={320}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">JSON Path</label>
        <AutoResizeTextInput
          value={path}
          onChange={(e) => setPath(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Output Type</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="String">String</option>
          <option value="Object">Object</option>
          <option value="Array">Array</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default JsonParserNode;
