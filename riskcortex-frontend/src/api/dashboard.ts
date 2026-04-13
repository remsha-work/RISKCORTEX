export const getDashboardSummary = async () => {
  return Promise.resolve({
    total_projects: 3,
    total_tasks: 10,
    total_risks: 5,
    total_users: 8
  })
}