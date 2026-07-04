import React from "react";
import { Handle, Position } from "reactflow";
import { Box, Trash2 } from "lucide-react";
import TextareaAutosize from "react-textarea-autosize";
import clsx from "clsx";
import { useStore } from "../store";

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
  showInputLabels = false,
}) {
  const IconToRender = Icon || Box;
  const removeNode = useStore((state) => state.removeNode);

  return (
    <div className="max-w-xs" style={{ width }}>
      <div className="bg-white border border-purple-200 rounded-md shadow-sm text-sm text-gray-800">
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-purple-50">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-purple-50 rounded">
              <IconToRender className="w-4 h-4 text-purple-600" />
            </div>
            <div className="font-semibold text-purple-700">{label}</div>
          </div>
          <button
            type="button"
            onClick={() => removeNode(id)}
            className="rounded p-1 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
            aria-label={`Delete ${label} node`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="relative px-3 py-2" style={{ minHeight: height }}>
          {inputs.map((h, i) => (
            <div
              key={`in-${h.id}`}
              className="absolute flex items-center"
              style={{
                top: `${(i + 1) * (100 / (inputs.length + 1))}%`,
                left: "0px",
                transform: "translateY(-50%)",
                zIndex: 20,
              }}
            >
              <Handle
                type="target"
                position={Position.Left}
                id={h.id}
                isConnectable
                style={{
                  position: "relative",
                  background: "#7c3aed",
                  width: "10px",
                  height: "10px",
                  zIndex: 20,
                  marginLeft: "-1px",
                }}
              />
              {showInputLabels && h.label ? (
                <span className="ml-2 rounded-full border border-purple-200 bg-purple-50 px-2 py-0.5 text-[10px] font-medium text-purple-700 whitespace-nowrap">
                  {h.label}
                </span>
              ) : null}
            </div>
          ))}

          {outputs.map((h, i) => (
            <Handle
              key={`out-${h.id}`}
              type="source"
              position={Position.Right}
              id={h.id}
              isConnectable
              style={{
                top: `${(i + 1) * (100 / (outputs.length + 1))}%`,
                background: "#7c3aed",
                zIndex: 10,
              }}
            />
          ))}

          <div className="pt-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
