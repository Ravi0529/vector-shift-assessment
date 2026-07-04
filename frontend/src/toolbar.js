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
} from "lucide-react";

export const PipelineToolbar = () => {
  return (
    <div className="p-3">
      <div className="mt-4 flex flex-wrap gap-3">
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
      </div>
    </div>
  );
};
