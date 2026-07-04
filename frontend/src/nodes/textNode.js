// textNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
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
        <input
          className="px-2 py-1 border rounded text-sm w-full"
          type="text"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
