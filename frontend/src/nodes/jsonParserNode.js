// jsonParserNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Hash } from "lucide-react";

export const JsonParserNode = ({ id, data }) => {
  const [path, setPath] = useState(data?.path || "$.data");

  return (
    <BaseNode
      id={id}
      label="JSON Parser"
      Icon={Hash}
      inputs={[{ id: "json", label: "JSON" }]}
      outputs={[{ id: "value", label: "Value" }]}
      width={320}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">JSONPath</label>
        <AutoResizeTextInput
          value={path}
          onChange={(e) => setPath(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};

export default JsonParserNode;
