import React from "react";
import { Handle, Position } from "reactflow";
import { Box } from "lucide-react";
import TextareaAutosize from "react-textarea-autosize";
import clsx from "clsx";

export function AutoResizeTextInput({ className = "", ...props }) {
  return (
    <TextareaAutosize
      minRows={1}
      maxRows={8}
      className={clsx(
        "w-full resize-none overflow-hidden rounded border border-gray-300 px-2 py-1 text-sm leading-5",
        className,
      )}
      {...props}
    />
  );
}

export default function BaseNode({
  id,
  label,
  inputs = [],
  outputs = [],
  width = 240,
  height = 100,
  children,
  Icon,
}) {
  const IconToRender = Icon || Box;

  return (
    <div className="max-w-xs" style={{ width }}>
      <div className="bg-white border border-purple-200 rounded-md shadow-sm text-sm text-gray-800">
        <div className="flex items-center gap-2 px-3 py-2 border-b border-purple-50">
          <div className="p-1 bg-purple-50 rounded">
            <IconToRender className="w-4 h-4 text-purple-600" />
          </div>
          <div className="font-semibold text-purple-700">{label}</div>
        </div>

        <div className="relative px-3 py-2" style={{ minHeight: height }}>
          {inputs.map((h, i) => (
            <Handle
              key={`in-${h.id}`}
              type="target"
              position={Position.Left}
              id={`${id}-${h.id}`}
              style={{
                top: `${(i + 1) * (100 / (inputs.length + 1))}%`,
                background: "#7c3aed",
              }}
            />
          ))}

          {outputs.map((h, i) => (
            <Handle
              key={`out-${h.id}`}
              type="source"
              position={Position.Right}
              id={`${id}-${h.id}`}
              style={{
                top: `${(i + 1) * (100 / (outputs.length + 1))}%`,
                background: "#7c3aed",
              }}
            />
          ))}

          <div className="pt-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
