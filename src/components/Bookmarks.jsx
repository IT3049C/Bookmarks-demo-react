import { useQuery } from '@tanstack/react-query'
const serverUrl = `http://localhost:3001`

const useGetCategoryBookmarks = (category) => {
  return useQuery({
    queryKey: [`bookmarks`, category],
    queryFn: () => fetch(`${serverUrl}/bookmarks/${category}`)
      .then(res => {
        if (!res.ok) { throw new Error(`Failed to load data`)}
        return res.json()
      }),
    enabled: Boolean(category)
  })
} 

export default function Bookmarks({ category }) {
  const {data: bookmarks, isLoading, error} = useGetCategoryBookmarks(category)

  if (!category) {
    return <main className="content">Select a category.</main>
  }
  if (error) {
    return <main className="content">Error loading bookmarks.</main>
  }
  if (isLoading) {
    return <main className="content">loading bookmarks...</main>
  }

  return (
    <main className="content">
      <div className="content-header">
        <h3>{category}</h3>
      </div>
      <ul className="bookmarks">
        {bookmarks.length === 0 ? (
          <li className="empty">No bookmarks yet.</li>
        ) : (
          bookmarks.map((b) => (
            <li key={b.id}>
              <div className="bookmark">
                {b.name}
              </div>
            </li>
          ))
        )}
      </ul>
    </main>
  )
}
