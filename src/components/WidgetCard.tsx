
import { Widget } from '@/types'
import { X } from 'react-feather'
import { useAppDispatch } from '@/hooks'
import { removeWidget } from '@/features/dashboard/dashboardSlice'

type Props = {
  widget: Widget
  categoryId: string
}

export default function WidgetCard({ widget, categoryId }: Props) {
  const dispatch = useAppDispatch()
  return (
    <div className="relative rounded-2xl bg-white shadow p-4 border border-gray-200">
      <button
        aria-label="Remove widget"
        className="absolute right-2 top-2 p-1 rounded hover:bg-gray-100"
        onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}
        title="Remove widget"
      >
        <X size={16} />
      </button>
      <h4 className="font-semibold mb-1">{widget.title}</h4>
      <p className="text-sm text-gray-600">{widget.text}</p>
    </div>
  )
}
