export type TasktType = {
  _id: string,
  workspace: string,
  title: string,
  category: string
};

export type TaskProps = {
  task: TasktType;
  fromCategoryIndex: number;
}

const TaskCard = ({ task, fromCategoryIndex }: TaskProps) => {
  const handleDragStart = (e: React.DragEvent) => {
    // Send task data as stringified JSON
    e.dataTransfer.setData("application/json", JSON.stringify({ task, fromCategoryIndex }));
  };

  return (
    <div
      className="rounded-2xl bg-blue-100 mb-2 px-2 cursor-move"
      draggable
      onDragStart={handleDragStart}
    >
      {task.title}
    </div>
  );
};

export default TaskCard;
