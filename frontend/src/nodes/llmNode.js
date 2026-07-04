// llmNode.js

import BaseNode from "../components/baseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      label="LLM"
      inputs={[
        { id: "system", label: "System" },
        { id: "prompt", label: "Prompt" },
      ]}
      outputs={[{ id: "response", label: "Response" }]}
      width={260}
      height={110}
    >
      <div className="text-sm text-gray-600">This is an LLM node.</div>
    </BaseNode>
  );
};
