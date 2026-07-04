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
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-gray-600">Knowledge Base Name</label>
        <AutoResizeTextInput
          value={knowledgeBaseName}
          onChange={(e) => setKnowledgeBaseName(e.target.value)}
        />

        <label className="text-xs font-medium text-gray-600">Chunk Size</label>
        <input
          type="number"
          min={1}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={chunkSize}
          onChange={(e) => setChunkSize(Number(e.target.value))}
        />

        <label className="text-xs font-medium text-gray-600">Chunk Overlap</label>
        <input
          type="number"
          min={0}
          className="rounded border border-gray-300 px-2 py-1 text-sm"
          value={chunkOverlap}
          onChange={(e) => setChunkOverlap(Number(e.target.value))}
        />

        <label className="text-xs font-medium text-gray-600">Embedding Model</label>
        <select
          className="rounded border border-gray-300 px-2 py-1 text-sm"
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
