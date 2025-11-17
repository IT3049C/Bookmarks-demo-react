import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addBookmark } from '../api'

export default function NewBookmarkForm({ category }) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const qc = useQueryClient()

  const mutation = useMutation({
    mutationFn: (payload) => addBookmark(payload),
    // optimistic update
    onMutate: async ({ category, bookmark }) => {
      await qc.cancelQueries(['bookmarks', category])
      const previous = qc.getQueryData(['bookmarks', category])
      qc.setQueryData(['bookmarks', category], (old = []) => [bookmark, ...old])
      return { previous }
    },
    onError: (_err, _newBookmark, context) => {
      if (context?.previous) {
        qc.setQueryData(['bookmarks', category], context.previous)
      }
    },
    onSettled: () => qc.invalidateQueries(['bookmarks', category]),
  })

  const submit = (e) => {
    e.preventDefault()
    if (!title || !url) return
    if (!category) return

    const bookmark = { id: `temp-${Date.now()}`, title, url }
    mutation.mutate({ category, bookmark })
    setTitle('')
    setUrl('')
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
