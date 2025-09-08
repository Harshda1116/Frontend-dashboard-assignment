
import WidgetCard from './WidgetCard'
import AddWidgetModal from './AddWidgetModal'
import { Category } from '@/types'

type Props = {
  category: Category
  search: string
}

export default function CategorySection({ category, search }: Props) {
  const filtered = category.widgets.filter(w =>
    w.title.toLowerCase().includes(search.toLowerCase()) ||
    w.text.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">{category.name}</h3>
        <AddWidgetModal categoryId={category.id} />
      </div>
      {filtered.length === 0 ? (
        <p className="text-sm text-gray-500">No widgets match the search in this category.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(w => (
            <WidgetCard key={w.id} widget={w} categoryId={category.id} />
          ))}
        </div>
      )}
    </section>
  )
}
