// textNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Type } from "lucide-react";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  return (
    <BaseNode
      id={id}
      label="Text"
      outputs={[{ id: "output", label: "Text" }]}
      width={300}
      Icon={Type}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Text</label>
        <AutoResizeTextInput
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
