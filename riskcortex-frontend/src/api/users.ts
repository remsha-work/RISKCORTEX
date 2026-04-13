export interface User {
  id: number
  full_name: string
  email: string
  role: string
  org_id: number
}

let users: User[] = [
  {
    id: 1,
    full_name: "Admin User",
    email: "admin@demo.com",
    role: "admin",
    org_id: 1
  }
]

// Register
export const registerUser = async (data: any) => {
  const newUser: User = {
    id: Date.now(),
    ...data
  }
  users.push(newUser)
  return Promise.resolve(newUser)
}

// Login
export const loginUser = async (data: any) => {
  const user = users.find(u => u.email === data.email)

  if (!user) {
    throw new Error("User not found")
  }

  // fake token
  localStorage.setItem("token", "fake-token")

  return Promise.resolve({
    user,
    token: "fake-token"
  })
}

// Get current user
export const getMe = async () => {
  return Promise.resolve(users[0])
}