// outputNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { ArrowLeftCircle } from "lucide-react";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Markdown");

  return (
    <BaseNode
      id={id}
      label="Output"
      inputs={[{ id: "value", label: "Value" }]}
      Icon={ArrowLeftCircle}
      width={300}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">Output Name</label>
        <AutoResizeTextInput
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Output Format</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Markdown">Markdown</option>
          <option value="JSON">JSON</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
