import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../api'

export default function Categories({ selected, onSelect }) {
  const { data: categories, isLoading, error } = useQuery({ queryKey: ['categories'], queryFn: getCategories })

  console.log(categories)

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
