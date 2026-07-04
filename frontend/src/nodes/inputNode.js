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
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Input Name
        </label>
        <AutoResizeTextInput
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Input Type
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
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
