const e = React.createElement;
const useState = React.useState;

function App() {

  // Predefined dropdown tasks
  const predefinedTasks = [
    "Complete Assignment",
    "Study React",
    "Go to Gym",
    "Read a Book",
    "Work on Project",
    "Meditate 10 Minutes"
  ];

  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(predefinedTasks[0]);
  const [customTask, setCustomTask] = useState("");

  // Add selected dropdown task
  function addSelectedTask() {
    addTask(selectedTask);
  }

  // Add custom task
  function addCustomTask() {
    if (customTask.trim() === "") return;
    addTask(customTask);
    setCustomTask("");
  }

  // Core add logic
  function addTask(name) {
    const newTask = {
      id: Date.now(),
      name,
      completed: false,
      priority: Math.floor(Math.random() * 3) + 1 // Random priority 1-3
    };
    setTasks([...tasks, newTask]);
  }

  // Toggle completion
  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  // Delete
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // Stats
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const highPriority = tasks.filter(t => t.priority === 3).length;

  return e("div", { className: "app" },

    e("h1", null, "Smart Task Manager"),

    // Dropdown control
    e("div", { className: "controls" },
      e("select", {
        value: selectedTask,
        onChange: (event) => setSelectedTask(event.target.value)
      },
        predefinedTasks.map(task =>
          e("option", { key: task, value: task }, task)
        )
      ),
      e("button", { onClick: addSelectedTask }, "Add From List")
    ),

    // Custom input
    e("div", { className: "controls" },
      e("input", {
        type: "text",
        placeholder: "Create your own task...",
        value: customTask,
        onChange: (event) => setCustomTask(event.target.value)
      }),
      e("button", { onClick: addCustomTask }, "Add Custom")
    ),

    // Task list
    tasks.map(task =>
      e("div", { key: task.id, className: "task" },

        e("div", null,
          e("div", {
            className: task.completed ? "completed" : ""
          }, task.name),
          e("small", null,
            `Priority: ${task.priority} | `,
            task.completed ? "Completed" : "Pending"
          )
        ),

        e("div", { className: "task-buttons" },
          e("button", {
            className: "complete-btn",
            onClick: () => toggleTask(task.id)
          }, task.completed ? "Undo" : "Complete"),

          e("button", {
            onClick: () => deleteTask(task.id)
          }, "Delete")
        )
      )
    ),

    // Stats section
    e("div", { className: "stats" },
      e("div", null, `Total Tasks: ${total}`),
      e("div", null, `Completed: ${completed}`),
      e("div", null, `Pending: ${pending}`),
      e("div", null, `Completion Rate: ${completionRate}%`),
      e("div", null, `High Priority Tasks: ${highPriority}`)
    )
  );
}

ReactDOM.render(
  e(App),
  document.getElementById("root")
);
