
import { useAppSelector } from './hooks'
import SearchBar from './components/SearchBar'
import CategorySection from './components/CategorySection'

export default function App() {
  const { categories, search } = useAppSelector(s => s.dashboard)
  return (
    <div className="mx-auto max-w-6xl p-4 md:p-8 space-y-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Executive Dashboards</h1>
          <p className="text-sm text-gray-600">Add and manage widgets by category. Search across all widgets.</p>
        </div>
        <div className="md:w-80">
          <SearchBar />
        </div>
      </header>

      <main className="space-y-10">
        {categories.map(cat => (
          <CategorySection key={cat.id} category={cat} search={search} />
        ))}
      </main>
    </div>
  )
}
