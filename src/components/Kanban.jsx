import React, { useContext, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { TaskContext } from "./TaskContext";

function Kanban() {
  const { tasks, setTasks } = useContext(TaskContext);
  const [newTask, setNewTask] = useState("");

  // Add task function
  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => ({ ...prev, todo: [...prev.todo, newTask] }));
    setNewTask("");
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceCol = source.droppableId;
    const destCol = destination.droppableId;

    const sourceTasks = Array.from(tasks[sourceCol]);
    const destTasks = Array.from(tasks[destCol]);

    const [movedTask] = sourceTasks.splice(source.index, 1);
    destTasks.splice(destination.index, 0, movedTask);

    setTasks((prev) => ({
      ...prev,
      [sourceCol]: sourceTasks,
      [destCol]: destTasks,
    }));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Kanban Board</h1>

      {/* Input field */}
      <div className="flex gap-2 mb-4">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={handleKeyDown}  // ✅ Enter key handler
          placeholder="New Task"
          className="border p-2 rounded flex-1"
        />
        <button onClick={addTask} className="bg-green-500 text-white p-2 rounded">
          Add
        </button>
      </div>

      {/* Kanban Columns */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(tasks).map(([colId, colTasks]) => (
            <Droppable droppableId={colId} key={colId}>
              {(provided) => (
                <div
                  className="bg-gray-100 p-4 rounded min-h-[300px]"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h2 className="font-semibold mb-2">{colId.toUpperCase()}</h2>
                  {colTasks.map((task, index) => (
                    <Draggable key={task} draggableId={task} index={index}>
                      {(provided) => (
                        <div
                          className="p-2 mb-2 bg-white shadow rounded flex justify-between"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {task}
                          <button
                            onClick={() =>
                              setTasks((prev) => ({
                                ...prev,
                                [colId]: prev[colId].filter((_, i) => i !== index),
                              }))
                            }
                            className="text-red-500"
                          >
                            X
                          </button>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default Kanban;
