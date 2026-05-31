import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (task) => {
    await API.post("/tasks", task);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const editTask = async (task) => {
    const title = prompt(
      "Edit Title",
      task.title
    );

    if (!title) return;

    await API.put(
      `/tasks/${task._id}`,
      {
        ...task,
        title
      }
    );

    fetchTasks();
  };

  return (
    <>
      <Navbar />

      <TaskForm onSubmit={addTask} />

      <div className="board">
        {["Todo", "In Progress", "Done"]
          .map((stage) => (
            <div
              key={stage}
              className="column"
            >
              <h2>{stage}</h2>

              {tasks
                .filter(
                  (t) => t.stage === stage
                )
                .map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onDelete={deleteTask}
                    onEdit={editTask}
                  />
                ))}
            </div>
          ))}
      </div>
    </>
  );
}

export default Dashboard;