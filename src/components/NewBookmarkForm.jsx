import { useState } from 'react'

export default function NewBookmarkForm({ category }) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  const submit = (e) => {
    e.preventDefault()
    // TODO: Add bookmark submission logic
  }

  return (
    <form onSubmit={submit} className="new-bookmark-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={category ? 'Title' : 'Choose a category first'}
        disabled={!category}
      />
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder={category ? 'https://' : ''}
        disabled={!category}
      />
      <button type="submit" disabled={!category}>
        Add
      </button>
    </form>
  )
}
