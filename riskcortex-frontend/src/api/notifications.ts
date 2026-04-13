export interface NotificationItem {
  id: number
  title: string
  message: string
  is_read: boolean
}

let notifications: NotificationItem[] = [
  { id: 1, title: "Welcome", message: "Welcome to RiskCortex", is_read: false }
]

export const getNotifications = async () => {
  return Promise.resolve(notifications)
}

export const markNotificationAsRead = async (id: number) => {
  const notif = notifications.find(n => n.id === id)
  if (notif) notif.is_read = true
  return Promise.resolve(notif)
}
