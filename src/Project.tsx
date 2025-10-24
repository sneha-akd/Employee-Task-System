import { useContext, useEffect, useState } from "react";
import { Authcontext, type AuthContextType } from "./Context/AuthContext";
import type { WorkspaceType } from "./Home";
// import { BiSolidPencil } from "react-icons/bi";
import type { TasktType } from "./TaskCard";
import TaskCard from "./TaskCard";
import WorkspaceHeader from "./WorkspaceHeader";

const categories: string[] = ["Backlog", "TODO", "InProgress", "Completed", "Rejected"];
type Props = {
  selectedworkspace: WorkspaceType | undefined;
  setselectedworkspace: React.Dispatch<React.SetStateAction<WorkspaceType | undefined>>;
  setWorkspaces: React.Dispatch<React.SetStateAction<WorkspaceType[]>>;

};

const Project = ({ selectedworkspace, setselectedworkspace, setWorkspaces }: Props) => {

  if (!selectedworkspace) return <h2>Please select workspace to get started</h2>;

  const gettoken = useContext(Authcontext);
  const { token } = gettoken as AuthContextType;

  const [tasks, setTasks] = useState<TasktType[][]>(categories.map((_) => []));
  // const [tasks, setTasks] = useState({});
  const [categoryTitles, setCategoryTitles] = useState(categories.map((_) => ""));

  // Index to show Create Task Input element
  const [active_task_input_index, setActiveTaskInputIndex] = useState<number | undefined>();

  // Fetch tasks
  useEffect(() => {
    fetch(`http://localhost:5010/task?workspace=${selectedworkspace._id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        let groupedTasks: TasktType[][] = categories.map(() => []);
        // data.tasks.forEach((item: TasktType) => {
        //   const category = item.category;
        //   const category_index = categories.findIndex((c) => c.toLowerCase() === category)

        //   if (!groupedTasks[category_index]) {
        //     groupedTasks[category_index] = [];
        //   }

        //   groupedTasks[category_index].push(item);
        // });
        for (let i = 0; i < data.tasks.length; ++i) {
          const category_index = categories.findIndex((c) => c.toLowerCase() === data.tasks[i].category)
          groupedTasks[category_index].push(data.tasks[i]);
        }

        setTasks(groupedTasks);
      })

      .catch((error) => console.error("Fetch error:", error));
  }, [selectedworkspace._id]);


  const handleshow = (index: number) => {
    setActiveTaskInputIndex(index);
  };

  // Handle submit
  const handlesubmit = async (e: React.FormEvent<HTMLFormElement>, index: number) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5010/task", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: categoryTitles[index],
          workspace: selectedworkspace._id,
          category: categories[index],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const newTask: TasktType = data.task;

        setTasks(preTasks => {
          const updatetask = [...preTasks];
          updatetask[index] = [...updatetask[index], newTask]
          return updatetask;
        });

        setValueToCategoryTitles("", index);
        setActiveTaskInputIndex(undefined);
      } else {
        const err = await res.json();
        alert(err.message);
      }

    } catch (error) {
      console.log(error);
    }
  };

  const handleDrop = async (e: React.DragEvent, toCategoryIndex: number) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("application/json");
    const { task, fromCategoryIndex } = JSON.parse(data);

    if (fromCategoryIndex === toCategoryIndex) return;

    const updatedTasks = [...tasks];

    // Remove task from old category
    updatedTasks[fromCategoryIndex] = updatedTasks[fromCategoryIndex].filter(t => t._id !== task._id);

    // Update the category locally
    const updatedTask = { ...task, category: categories[toCategoryIndex].toLowerCase() };

    // Add to new category
    updatedTasks[toCategoryIndex] = [...updatedTasks[toCategoryIndex], updatedTask];

    setTasks(updatedTasks);

    // Update backend
    try {
      await fetch(`http://localhost:5010/task/${task._id}`, {
        method: "PUT", // or PUT depending on your backend
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category: categories[toCategoryIndex].toLowerCase(),
        }),
      });
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    setValueToCategoryTitles(e.target.value, index);
  };

  const setValueToCategoryTitles = (title: string, index: number) => {
    let newtitles = [...categoryTitles];
    newtitles[index] = title;
    setCategoryTitles(newtitles);
  }

  return (
    <>
      <WorkspaceHeader selectedworkspace={selectedworkspace} setselectedworkspace={setselectedworkspace} setWorkspaces={setWorkspaces} />

      <div className="flex gap-2">
        {categories.map((item, index) => {
          return (
            <div
              key={index}
              className="border-blue-200 rounded-2xl border-2 min-w-50 max-w-100 relative p-2 pb-[30px] max-h-[75dvh] flex flex-col"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, index)}
            >
              <header>{item}</header>
              <div className="flex-1 overflow-auto">
                {tasks[index].map((task_item) => (
                  <TaskCard
                    key={task_item._id}
                    task={task_item}
                    fromCategoryIndex={index}
                  />
                ))}
              </div>
              <div className="absolute bottom-0 left-0 w-full">
                {active_task_input_index === index ? (
                  <form onSubmit={(e) => handlesubmit(e, index)} className="flex p-1">
                    <input
                      value={categoryTitles[index]}
                      type="text"
                      placeholder="task"
                      className="w-full"
                      onChange={(e) => handleInputChange(e, index)}
                    />
                    <button className="size-4 px-1">+</button>
                    <button
                      className="size-4 px-1"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTaskInputIndex(undefined);
                      }}
                    >
                      x
                    </button>
                  </form>
                ) : (
                  <button
                    className="border-b-gray-500 w-full"
                    onClick={() => handleshow(index)}
                  >
                    + Add task
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Project;