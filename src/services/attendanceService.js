import api from './axios'

// Mirrors AttendanceController exactly, including the backend's own
// spelling of "subjet" in this one path — do not "fix" it here, it has to
// match the real endpoint.
export const fetchAllAttendance = () => api.get('/attendance/get-all-attendance-records')
export const fetchAttendanceByDateSubject = (date, subjectId) =>
  api.get(`/attendance/get-attendance-by-date-subjet/${date}/${subjectId}`)
export const takeAttendance = (payload) => api.post('/attendance/take-attendance', payload)
