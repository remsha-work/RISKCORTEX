export interface Team {
  id: number
  name: string
  project_id: number
}

let teams: Team[] = [
  { id: 1, name: "Frontend Team", project_id: 1 }
]

export const getTeams = async () => Promise.resolve(teams)

export const createTeam = async (data: Team) => {
  const team = { ...data, id: Date.now() }
  teams.push(team)
  return Promise.resolve(team)
}