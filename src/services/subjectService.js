import api from './axios'

// Mirrors SubjectController paths exactly.
export const fetchAllSubjects = () => api.get('/subject/get-all-subjects')
export const fetchSubjectById = (id) => api.get(`/subject/get-subject-by-id/${id}`)
export const createSubject = (payload) => api.post('/subject/add-subject', payload)
export const updateSubject = (payload) => api.put('/subject/update-subject', payload)
export const deleteSubject = (id) => api.delete(`/subject/delete-subject/${id}`)
