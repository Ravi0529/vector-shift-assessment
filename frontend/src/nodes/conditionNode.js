// conditionNode.js

import { useState } from "react";
import BaseNode from "../components/baseNode";
import { Slash } from "lucide-react";

export const ConditionNode = ({ id, data }) => {
  const [left, setLeft] = useState(data?.left || "{{input}}");
  const [op, setOp] = useState(data?.op || "==");
  const [right, setRight] = useState(data?.right || "true");

  return (
    <BaseNode
      id={id}
      label="Condition"
      Icon={Slash}
      inputs={[
        { id: "a", label: "A" },
        { id: "b", label: "B" },
      ]}
      outputs={[
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ]}
      width={300}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Left</label>
        <input
          className="px-2 py-1 border rounded text-sm"
          value={left}
          onChange={(e) => setLeft(e.target.value)}
        />

        <label className="text-xs text-gray-600">Operator</label>
        <select
          className="px-2 py-1 border rounded text-sm"
          value={op}
          onChange={(e) => setOp(e.target.value)}
        >
          <option value="==">==</option>
          <option value="!=">!=</option>
          <option value=">">{">"}</option>
          <option value="<">{"<"}</option>
        </select>

        <label className="text-xs text-gray-600">Right</label>
        <input
          className="px-2 py-1 border rounded text-sm"
          value={right}
          onChange={(e) => setRight(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};

export default ConditionNode;
