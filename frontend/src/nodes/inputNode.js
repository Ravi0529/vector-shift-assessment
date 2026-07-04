// inputNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { LogIn } from "lucide-react";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_"),
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  return (
    <BaseNode
      id={id}
      label="Input"
      outputs={[{ id: "value", label: "Value" }]}
      Icon={LogIn}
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
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
