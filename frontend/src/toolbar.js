// toolbar.js

import { DraggableNode } from "./draggableNode";
import {
  ArrowRightCircle,
  ArrowLeftCircle,
  Type,
  Bot,
  BookOpen,
  Database,
  Globe,
  Search,
  Braces,
  GitBranch,
} from "lucide-react";

export const PipelineToolbar = () => {
  return (
    <div className="glass-strong border-b border-[#e5e2f0] px-5 py-3.5">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-3 flex items-center gap-2.5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-vs-500">
            Node Library
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-vs-200 to-transparent" />
        </div>

        <div className="flex flex-wrap gap-2.5">
          <DraggableNode
            type="customInput"
            label="Input"
            Icon={ArrowRightCircle}
          />
          <DraggableNode
            type="customOutput"
            label="Output"
            Icon={ArrowLeftCircle}
          />
          <DraggableNode type="text" label="Text" Icon={Type} />
          <DraggableNode type="llm" label="LLM" Icon={Bot} />
          <DraggableNode
            type="knowledge"
            label="Knowledge Base"
            Icon={BookOpen}
          />
          <DraggableNode
            type="vectorSearch"
            label="Vector Search"
            Icon={Database}
          />
          <DraggableNode type="apiRequest" label="API Request" Icon={Globe} />
          <DraggableNode type="webSearch" label="Web Search" Icon={Search} />
          <DraggableNode type="jsonParser" label="JSON Parser" Icon={Braces} />
          <DraggableNode type="condition" label="Condition" Icon={GitBranch} />
        </div>
      </div>
    </div>
  );
};
