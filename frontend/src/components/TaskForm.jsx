import { useState } from "react";

function TaskForm({ onSubmit }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    stage: "Todo"
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(task);

    setTask({
      title: "",
      description: "",
      stage: "Todo"
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="task-form"
    >
      <input
        placeholder="Title"
        value={task.title}
        onChange={(e) =>
          setTask({
            ...task,
            title: e.target.value
          })
        }
      />

      <input
        placeholder="Description"
        value={task.description}
        onChange={(e) =>
          setTask({
            ...task,
            description: e.target.value
          })
        }
      />

      <select
        value={task.stage}
        onChange={(e) =>
          setTask({
            ...task,
            stage: e.target.value
          })
        }
      >
        <option>Todo</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>

      <button>Add Task</button>
    </form>
  );
}

export default TaskForm;