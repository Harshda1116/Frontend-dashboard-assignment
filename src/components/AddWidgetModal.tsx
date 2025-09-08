
import { useState } from 'react'
import { useAppDispatch } from '@/hooks'
import { addWidget } from '@/features/dashboard/dashboardSlice'

type Props = {
  categoryId: string
}

export default function AddWidgetModal({ categoryId }: Props) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')

  const dispatch = useAppDispatch()

  const submit = () => {
    if (!title.trim()) return
    dispatch(addWidget({ categoryId, title: title.trim(), text: text.trim() || 'Random text' }))
    setTitle(''); setText(''); setOpen(false)
  }

  if (!open) {
    return (
      <button
        className="rounded-xl bg-black text-white px-3 py-2 text-sm hover:opacity-90"
        onClick={() => setOpen(true)}
      >
        + Add Widget
      </button>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-semibold mb-4">Add Widget</h3>
        <div className="space-y-3">
          <input
            className="w-full rounded-xl border border-gray-300 px-3 py-2"
            placeholder="Widget name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="w-full rounded-xl border border-gray-300 px-3 py-2 h-28"
            placeholder="Widget text (optional)"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-3 py-2 rounded-xl border" onClick={() => setOpen(false)}>Cancel</button>
          <button className="px-3 py-2 rounded-xl bg-black text-white" onClick={submit}>Add</button>
        </div>
      </div>
    </div>
  )
}
