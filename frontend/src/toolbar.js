// toolbar.js

import { DraggableNode } from "./draggableNode";
import {
  LogIn,
  Cpu,
  Download,
  Type,
  Send,
  Slash,
  Hash,
  Book,
  Search,
} from "lucide-react";

export const PipelineToolbar = () => {
  return (
    <div className="p-3">
      <div className="mt-4 flex flex-wrap gap-3">
        <DraggableNode type="customInput" label="Input" Icon={LogIn} />
        <DraggableNode type="llm" label="LLM" Icon={Cpu} />
        <DraggableNode type="customOutput" label="Output" Icon={Download} />
        <DraggableNode type="text" label="Text" Icon={Type} />
        <DraggableNode type="apiRequest" label="API" Icon={Send} />
        <DraggableNode type="condition" label="Condition" Icon={Slash} />
        <DraggableNode type="jsonParser" label="JSON" Icon={Hash} />
        <DraggableNode type="knowledge" label="Knowledge" Icon={Book} />
        <DraggableNode type="webSearch" label="Search" Icon={Search} />
      </div>
    </div>
  );
};
