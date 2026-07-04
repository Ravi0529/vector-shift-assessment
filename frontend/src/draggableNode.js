// draggableNode.js

export const DraggableNode = ({ type, label, Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.currentTarget.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.currentTarget.style.cursor = "grab")}
      className="group flex items-center gap-2.5 rounded-xl border border-vs-100 bg-white px-3.5 py-2.5 shadow-vs cursor-grab select-none transition-all duration-200 hover:shadow-vs-md hover:border-vs-200 hover:scale-[1.03] active:scale-[0.98]"
      draggable
    >
      <div className="pointer-events-none flex h-8 w-8 items-center justify-center rounded-lg bg-vs-50 transition-colors group-hover:bg-vs-100">
        {Icon ? (
          <Icon className="h-4 w-4 text-vs-500 transition-colors group-hover:text-vs-600" />
        ) : (
          <div className="h-4 w-4 rounded bg-vs-200" />
        )}
      </div>
      <span className="pointer-events-none text-xs font-semibold text-[#1a1528] whitespace-nowrap">
        {label}
      </span>
    </div>
  );
};
