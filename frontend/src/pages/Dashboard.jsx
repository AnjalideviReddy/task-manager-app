import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [stage, setStage] = useState("Todo");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createTask = async () => {
    if (!title) {
      alert("Enter task title");
      return;
    }

    try {
      await API.post("/tasks", {
        title,
        description,
        stage,
      });

      setTitle("");
      setDescription("");
      setStage("Todo");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>
        Task Manager
      </h1>

      {/* Add Task Form */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <select
          value={stage}
          onChange={(e) =>
            setStage(e.target.value)
          }
        >
          <option value="Todo">
            Todo
          </option>

          <option value="In Progress">
            In Progress
          </option>

          <option value="Done">
            Done
          </option>
        </select>

        <button onClick={createTask}>
          Add Task
        </button>
      </div>

      {/* Columns */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Todo */}

        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>Todo</h2>

          {tasks
            .filter(
              (task) =>
                task.stage === "Todo"
            )
            .map((task) => (
              <div
                key={task._id}
                style={{
                  background: "#eef2ff",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3>{task.title}</h3>

                <p>
                  {task.description}
                </p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
        </div>

        {/* In Progress */}

        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>In Progress</h2>

          {tasks
            .filter(
              (task) =>
                task.stage ===
                "In Progress"
            )
            .map((task) => (
              <div
                key={task._id}
                style={{
                  background: "#eef2ff",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3>{task.title}</h3>

                <p>
                  {task.description}
                </p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
        </div>

        {/* Done */}

        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>Done</h2>

          {tasks
            .filter(
              (task) =>
                task.stage === "Done"
            )
            .map((task) => (
              <div
                key={task._id}
                style={{
                  background: "#eef2ff",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3>{task.title}</h3>

                <p>
                  {task.description}
                </p>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  Delete
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;