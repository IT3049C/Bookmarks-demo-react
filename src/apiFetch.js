const BASE_URL = 'http://localhost:3001'

async function request(path, options) {
  const res = await fetch(`${BASE_URL}${path}`, options)
  if (!res.ok) {
    const contentType = res.headers.get('content-type') || ''
    let body
    try {
      if (contentType.includes('application/json')) body = await res.json()
      else body = await res.text()
    } catch {
      body = await res.text().catch(() => '')
    }
    const err = new Error(`HTTP ${res.status}: ${JSON.stringify(body)}`)
    err.status = res.status
    err.body = body
    throw err
  }

  // Try to parse JSON if present; otherwise return text or null
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

export const getCategories = async () => {
  return request('/categories')
}

export const getBookmarks = async (category) => {
  return request(`/bookmarks/${encodeURIComponent(category)}`)
}

export const addBookmark = async ({ category, bookmark }) => {
  return request(`/bookmarks/${encodeURIComponent(category)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookmark),
  })
}

export const deleteBookmark = async ({ category, id }) => {
  return request(`/bookmarks/${encodeURIComponent(category)}/${id}`, {
    method: 'DELETE',
  })
}

export default { getCategories, getBookmarks, addBookmark, deleteBookmark }
