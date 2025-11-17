/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react'
const serverUrl = `http://localhost:3001`

export default function Bookmarks({ category }) {
  const [bookmarks, setBookmarks] = useState()
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  
  useEffect(() => {
    let ignore = false;
    setIsLoading(true)
    if(!category) return
    fetch(`${serverUrl}/bookmarks/${category}`)
      .then(res => {
        if (!res.ok) { throw new Error(`Failed to load data`)}
        return res.json()
      })
      .then(data => {
        if(!ignore) {
          setBookmarks(data)
          setError(null);
          setIsLoading(false)
        }          
      })
      .catch(error => {
        setError(error)
        setIsLoading(false)
      })

      return () => {
        ignore = true
      }
  }, [category])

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
