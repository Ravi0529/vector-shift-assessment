// knowledgeNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { BookOpen } from "lucide-react";

export const KnowledgeNode = ({ id, data }) => {
  const [knowledgeBaseName, setKnowledgeBaseName] = useState(
    data?.knowledgeBaseName || "knowledge-base",
  );
  const [chunkSize, setChunkSize] = useState(data?.chunkSize || 512);
  const [chunkOverlap, setChunkOverlap] = useState(data?.chunkOverlap || 64);
  const [embeddingModel, setEmbeddingModel] = useState(
    data?.embeddingModel || "OpenAI",
  );

  return (
    <BaseNode
      id={id}
      label="Knowledge Base"
      Icon={BookOpen}
      inputs={[{ id: "documents", label: "Documents" }]}
      outputs={[{ id: "chunks", label: "Chunks" }]}
      width={330}
    >
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Knowledge Base Name
        </label>
        <AutoResizeTextInput
          value={knowledgeBaseName}
          onChange={(e) => setKnowledgeBaseName(e.target.value)}
          className="focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Chunk Size
        </label>
        <input
          type="number"
          min={1}
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={chunkSize}
          onChange={(e) => setChunkSize(Number(e.target.value))}
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Chunk Overlap
        </label>
        <input
          type="number"
          min={0}
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={chunkOverlap}
          onChange={(e) => setChunkOverlap(Number(e.target.value))}
        />

        <label className="text-xs font-semibold text-[#6b6585] uppercase tracking-wide">
          Embedding Model
        </label>
        <select
          className="w-full rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm text-[#1a1528] transition-colors hover:border-vs-300 focus:border-vs-400 focus:ring-2 focus:ring-vs-100"
          value={embeddingModel}
          onChange={(e) => setEmbeddingModel(e.target.value)}
        >
          <option value="OpenAI">OpenAI</option>
          <option value="Gemini">Gemini</option>
          <option value="Cohere">Cohere</option>
          <option value="BGE">BGE</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default KnowledgeNode;
