// inputNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { ArrowRightCircle } from "lucide-react";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  return (
    <BaseNode
      id={id}
      label="Input"
      outputs={[{ id: "value", label: "Value" }]}
      Icon={ArrowRightCircle}
      width={300}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">Input Name</label>
        <AutoResizeTextInput
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Input Type</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
          <option value="Image">Image</option>
          <option value="JSON">JSON</option>
        </select>
      </div>
    </BaseNode>
  );
};
