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
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Output Name
        </label>
        <AutoResizeTextInput
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Output Format
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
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
