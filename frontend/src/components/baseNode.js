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
        "w-full resize-none overflow-hidden rounded-lg border border-vs-200 bg-white px-3 py-1.5 text-sm leading-5 text-[#1a1528] placeholder-[#6b6585]/50 transition-colors hover:border-vs-300",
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
      <div className="overflow-hidden rounded-xl border border-[#e5e2f0] bg-white shadow-vs-md transition-shadow duration-200 hover:shadow-vs-lg text-sm text-[#1a1528]">
        {/* ── Header ───────────────────────────────── */}
        <div className="relative flex items-center justify-between gap-2 px-3.5 py-2.5 bg-gradient-to-r from-vs-50 to-white border-b border-[#e5e2f0]">
          {/* Left accent bar */}
          <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl bg-gradient-to-b from-vs-500 to-vs-400" />

          <div className="flex items-center gap-2.5 pl-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-vs-100/70 shadow-sm">
              <IconToRender className="h-3.5 w-3.5 text-vs-600" />
            </div>
            <span className="font-bold text-vs-700 tracking-tight">
              {label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => removeNode(id)}
            className="rounded-lg p-1.5 text-[#6b6585]/50 transition-all duration-150 hover:bg-red-50 hover:text-red-500 hover:shadow-sm"
            aria-label={`Delete ${label} node`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ── Body ─────────────────────────────────── */}
        <div className="relative px-3.5 py-3" style={{ minHeight: height }}>
          {/* Input handles */}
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
                  background: "#513dd9",
                  width: "11px",
                  height: "11px",
                  zIndex: 20,
                  marginLeft: "-1px",
                  border: "2px solid #fff",
                }}
              />
              {showInputLabels && h.label ? (
                <span className="ml-2 rounded-full border border-vs-200 bg-vs-50 px-2 py-0.5 text-[10px] font-semibold text-vs-600 whitespace-nowrap shadow-sm">
                  {h.label}
                </span>
              ) : null}
            </div>
          ))}

          {/* Output handles */}
          {outputs.map((h, i) => (
            <Handle
              key={`out-${h.id}`}
              type="source"
              position={Position.Right}
              id={h.id}
              isConnectable
              style={{
                top: `${(i + 1) * (100 / (outputs.length + 1))}%`,
                background: "#513dd9",
                zIndex: 10,
                border: "2px solid #fff",
              }}
            />
          ))}

          <div className="pt-1">{children}</div>
        </div>
      </div>
    </div>
  );
}
