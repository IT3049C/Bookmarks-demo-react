import { useState } from 'react'
import './App.css'
import Categories from './components/Categories'
import Bookmarks from './components/Bookmarks'
import NewBookmarkForm from './components/NewBookmarkForm'

function App() {
  const [category, setCategory] = useState(null)

  return (
    <>
      <header className="header">
        <h1>React Query demo — Bookmarks</h1>
        <p className="subtitle">Learning React Query through fetching, caching, and optimistic updates</p>
      </header>
      <div className="app-grid">
        <Categories selected={category} onSelect={setCategory} />
        <div className="main-column">
          <NewBookmarkForm category={category} />
          <Bookmarks category={category} />
        </div>
      </div>
    </>
  )
}

export default App
