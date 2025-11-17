import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:3001' })

export const getCategories = async () => {
  const { data } = await api.get('/categories')
  return data.categories
}

export const getBookmarks = async (category) => {
  const { data } = await api.get(`/bookmarks/${category}`)
  return data
}

export const addBookmark = async ({ category, bookmark }) => {
  const { data } = await api.post(`/bookmarks/${category}`, bookmark)
  return data
}

export const deleteBookmark = async ({ category, id }) => {
  const { data } = await api.delete(`/bookmarks/${category}/${id}`)
  return data
}

export default api
