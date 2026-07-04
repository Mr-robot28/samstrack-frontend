import api from './axios'

// Mirrors StudentController paths exactly.
export const fetchAllStudents = () => api.get('/student/get-all-students')
export const fetchStudentById = (id) => api.get(`/student/get-student-by-id/${id}`)
export const createStudent = (payload) => api.post('/student/add-student', payload)
export const updateStudent = (payload) => api.put('/student/update-student', payload)
export const deleteStudent = (id) => api.delete(`/student/delete-student/${id}`)
