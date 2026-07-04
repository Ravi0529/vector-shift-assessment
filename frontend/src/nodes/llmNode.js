// llmNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Bot } from "lucide-react";

export const LLMNode = ({ id, data }) => {
  const [llmName, setLlmName] = useState(data?.llmName || "GPT-4o");
  const [model, setModel] = useState(data?.model || "GPT-4o");
  const [temperature, setTemperature] = useState(data?.temperature || 0.7);
  const [maxTokens, setMaxTokens] = useState(data?.maxTokens || 1024);
  const [systemPrompt, setSystemPrompt] = useState(
    data?.systemPrompt || "You are a helpful assistant.",
  );
  const [userPrompt, setUserPrompt] = useState(data?.userPrompt || "");
  const [usePersonalKeys, setUsePersonalKeys] = useState(
    data?.usePersonalKeys || false,
  );

  return (
    <BaseNode
      id={id}
      label="LLM"
      inputs={[
        { id: "system", label: "System Prompt" },
        { id: "prompt", label: "User Prompt" },
      ]}
      outputs={[{ id: "response", label: "Response" }]}
      width={320}
      Icon={Bot}
    >
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          LLM Name
        </label>
        <input
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={llmName}
          onChange={(e) => setLlmName(e.target.value)}
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          System Prompt
        </label>
        <AutoResizeTextInput
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          User Prompt
        </label>
        <AutoResizeTextInput
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Model
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        >
          <option value="GPT-4o">GPT-4o</option>
          <option value="Claude Sonnet">Claude Sonnet</option>
          <option value="Gemini 2.5 Pro">Gemini 2.5 Pro</option>
          <option value="Llama 3.1">Llama 3.1</option>
        </select>

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Temperature
        </label>
        <input
          type="number"
          step="0.1"
          min="0"
          max="2"
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Max Tokens
        </label>
        <input
          type="number"
          min="1"
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={maxTokens}
          onChange={(e) => setMaxTokens(Number(e.target.value))}
        />

        <label className="flex items-center gap-2 text-xs font-semibold text-[#6b6585] uppercase tracking-wide cursor-pointer">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-vs-300 text-vs-600 focus:ring-vs-500 accent-vs-500 cursor-pointer"
            checked={usePersonalKeys}
            onChange={(e) => setUsePersonalKeys(e.target.checked)}
          />
          Use Personal Keys
        </label>
      </div>
    </BaseNode>
  );
};
