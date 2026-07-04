import api from './axios'

// Mirrors UserController exactly.
export const fetchAllUsers = () => api.get('/user/get-all-user')
export const fetchAllAdmins = () => api.get('/user/get-all-admin')
export const fetchAllFaculties = () => api.get('/user/get-all-faculty')
export const fetchUserByUsername = (username) => api.get(`/user/get-user-by-username/${username}`)
export const updateUser = (payload) => api.put('/user/update-user', payload)
// Backend expects ?username=xxx as a query param, not a path segment.
export const deleteUser = (username) =>
  api.delete('/user/delete-user-by-username', { params: { username } })
