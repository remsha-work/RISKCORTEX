export interface Task {
  id: number
  title: string
  status: "todo" | "in_progress" | "done"
  project_id: number
}

let tasks: Task[] = [
  { id: 1, title: "Design UI", status: "todo", project_id: 1 },
  { id: 2, title: "Build API", status: "in_progress", project_id: 1 },
  { id: 3, title: "Testing", status: "done", project_id: 1 }
]

export const getTasks = async () => {
  return Promise.resolve(tasks)
}

export const getTaskBoard = async () => {
  return Promise.resolve({
    todo: tasks.filter(t => t.status === "todo"),
    in_progress: tasks.filter(t => t.status === "in_progress"),
    done: tasks.filter(t => t.status === "done")
  })
}

export const createTask = async (task: Task) => {
  const newTask = { ...task, id: Date.now() }
  tasks.push(newTask)
  return Promise.resolve(newTask)
}

export const updateTask = async (id: number, data: Partial<Task>) => {
  const task = tasks.find(t => t.id === id)
  if (task) Object.assign(task, data)
  return Promise.resolve(task)
}

export const deleteTask = async (id: number) => {
  tasks = tasks.filter(t => t.id !== id)
  return Promise.resolve(true)
}