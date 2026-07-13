import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { GitBranch } from "lucide-react";

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(
    data?.condition || "{{score}} > 50",
  );
  const [leftLabel, setLeftLabel] = useState(data?.leftLabel || "True");
  const [rightLabel, setRightLabel] = useState(data?.rightLabel || "False");

  return (
    <BaseNode
      id={id}
      label="Condition"
      Icon={GitBranch}
      inputs={[{ id: "input", label: "Input" }]}
      outputs={[
        { id: "true", label: leftLabel },
        { id: "false", label: rightLabel },
      ]}
      width={340}
      showInputLabels
    >
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold uppercase tracking-wide text-[#6b6585]">
          Condition
        </label>
        <AutoResizeTextInput
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          placeholder="{{score}} > 50"
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-[#6b6585]">
              True Label
            </label>
            <AutoResizeTextInput
              value={leftLabel}
              onChange={(e) => setLeftLabel(e.target.value)}
              className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-[#6b6585]">
              False Label
            </label>
            <AutoResizeTextInput
              value={rightLabel}
              onChange={(e) => setRightLabel(e.target.value)}
              className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
            />
          </div>
        </div>
      </div>
    </BaseNode>
  );
};

export default ConditionNode;
