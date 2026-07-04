// draggableNode.js

export const DraggableNode = ({ type, label, Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      className="flex flex-col items-center justify-center gap-1 w-20 h-20 p-2 bg-white border border-purple-100 rounded-lg shadow-sm cursor-grab hover:shadow-md"
      draggable
    >
      {Icon ? (
        <Icon className="w-5 h-5 text-purple-600" />
      ) : (
        <div className="w-5 h-5 bg-purple-100 rounded" />
      )}
      <span className="text-xs text-purple-700 text-center">{label}</span>
    </div>
  );
};
