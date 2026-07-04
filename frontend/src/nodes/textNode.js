// textNode.js

import { useState } from "react";
import BaseNode, { AutoResizeTextInput } from "../components/baseNode";
import { Type } from "lucide-react";

const PLACEHOLDER_REGEX = /\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g;

export function parseTemplateVariables(text = "") {
  const variables = [];
  const seen = new Set();

  for (const match of text.matchAll(PLACEHOLDER_REGEX)) {
    const variableName = match[1];
    if (!seen.has(variableName)) {
      seen.add(variableName);
      variables.push({ name: variableName, id: variableName });
    }
  }

  return variables;
}

export function resolveTemplateText(text = "", values = {}) {
  return (text || "").replace(PLACEHOLDER_REGEX, (_, variableName) => {
    return values[variableName] !== undefined
      ? String(values[variableName])
      : `{{${variableName}}}`;
  });
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const variables = parseTemplateVariables(currText);
  const resolvedText = resolveTemplateText(currText, data?.inputValues || {});

  return (
    <BaseNode
      id={id}
      label="Text"
      inputs={variables.map((variable) => ({
        id: variable.id,
        label: variable.name,
      }))}
      outputs={[{ id: "output", label: "Text" }]}
      width={300}
      Icon={Type}
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-600">Text</label>
        <AutoResizeTextInput
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
