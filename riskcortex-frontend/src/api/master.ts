export const getUsers = async () => {
  return Promise.resolve([
    { id: 1, name: "Admin User" },
    { id: 2, name: "Manager" }
  ])
}