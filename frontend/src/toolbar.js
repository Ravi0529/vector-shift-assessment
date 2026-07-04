// toolbar.js

import { DraggableNode } from "./draggableNode";
import {
  LogIn,
  Cpu,
  Download,
  Type,
  Send,
  Hash,
  Book,
  Search,
  ScanSearch,
} from "lucide-react";

export const PipelineToolbar = () => {
  return (
    <div className="p-3">
      <div className="mt-4 flex flex-wrap gap-3">
        <DraggableNode type="customInput" label="Input" Icon={LogIn} />
        <DraggableNode type="customOutput" label="Output" Icon={Download} />
        <DraggableNode type="text" label="Text" Icon={Type} />
        <DraggableNode type="llm" label="LLM" Icon={Cpu} />
        <DraggableNode type="knowledge" label="Knowledge" Icon={Book} />
        <DraggableNode
          type="vectorSearch"
          label="Vector Search"
          Icon={ScanSearch}
        />
        <DraggableNode type="apiRequest" label="API" Icon={Send} />
        <DraggableNode type="webSearch" label="Search" Icon={Search} />
        <DraggableNode type="jsonParser" label="JSON" Icon={Hash} />
      </div>
    </div>
  );
};
