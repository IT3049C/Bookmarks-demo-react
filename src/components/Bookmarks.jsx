import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBookmarks, deleteBookmark } from '../api'

export default function Bookmarks({ category }) {
  const qc = useQueryClient()

  const { data: bookmarks = [], isFetching, error } = useQuery({
    queryKey: ['bookmarks', category],
    queryFn: () => getBookmarks(category),
    enabled: !!category,
  })
  console.log(bookmarks)

  const deleteMutation = useMutation({
    mutationFn: ({ category, id }) => deleteBookmark({ category, id }),
    onMutate: async ({ category, id }) => {
      await qc.cancelQueries(['bookmarks', category])
      const previous = qc.getQueryData(['bookmarks', category])
      qc.setQueryData(['bookmarks', category], (old = []) => old.filter((b) => b.id !== id))
      return { previous }
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) qc.setQueryData(['bookmarks', category], context.previous)
    },
    onSettled: () => qc.invalidateQueries(['bookmarks', category]),
  })

  if (!category) return <main className="content">Select a category.</main>
  if (isFetching) return <main className="content">Loading bookmarks…</main>
  if (error) return <main className="content">Error loading bookmarks.</main>

  return (
    <main className="content">
      <div className="content-header">
        <h3>{category}</h3>
        <div>
          <button className="secondary" onClick={() => qc.invalidateQueries(['bookmarks', category])}>
            Refresh
          </button>
        </div>
      </div>
      <ul className="bookmarks">
        {bookmarks.length === 0 ? (
          <li className="empty">No bookmarks yet.</li>
        ) : (
          bookmarks.map((b) => (
            <li key={b.id}>
              <div className="bookmark">
                  {b.name}
                <button className="danger" onClick={() => deleteMutation.mutate({ category, id: b.id })}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </main>
  )
}
