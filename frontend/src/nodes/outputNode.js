// outputNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Download } from "lucide-react";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  return (
    <BaseNode
      id={id}
      label="Output"
      inputs={[{ id: "value", label: "Value" }]}
      Icon={Download}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Name</label>
        <input
          className="px-2 py-1 border rounded text-sm"
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />

        <label className="text-xs text-gray-600">Type</label>
        <select
          className="px-2 py-1 border rounded text-sm"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
