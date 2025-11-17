import { useState, useEffect } from 'react'

export default function Categories({ selected, onSelect }) {
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3001/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data.categories)
        setIsLoading(false)
      })
      .catch(err => {
        setError(err)
        setIsLoading(false)
      })
  }, [])

  if (isLoading) return <aside className="sidebar">Loading categories…</aside>
  if (error) return <aside className="sidebar">Error loading categories</aside>

  return (
    <aside className="sidebar">
      <h3>Categories</h3>
      <ul>
        {categories.map((cat) => (
          <li key={cat}>
            <button className={cat === selected ? 'active' : ''} onClick={() => onSelect(cat)}>
              {cat}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
