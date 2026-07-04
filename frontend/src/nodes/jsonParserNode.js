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
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          JSON Path
        </label>
        <AutoResizeTextInput
          value={path}
          onChange={(e) => setPath(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Output Type
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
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
