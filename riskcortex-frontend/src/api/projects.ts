export interface Project {
  id: number
  name: string
  description?: string
  status?: string
  project_manager_id?: number
}

let projects: Project[] = [
  {
    id: 1,
    name: "AI Dashboard",
    description: "Dashboard project",
    status: "Active"
  }
]

export const getProjects = async () => {
  return Promise.resolve(projects)
}

export const getProjectById = async (id: number) => {
  return Promise.resolve(projects.find(p => p.id === id))
}

export const createProject = async (data: Project) => {
  const newProject = { ...data, id: Date.now() }
  projects.push(newProject)
  return Promise.resolve(newProject)
}