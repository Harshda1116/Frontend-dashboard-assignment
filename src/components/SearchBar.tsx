
import { useAppDispatch, useAppSelector } from '@/hooks'
import { setSearch } from '@/features/dashboard/dashboardSlice'

export default function SearchBar() {
  const dispatch = useAppDispatch()
  const search = useAppSelector(s => s.dashboard.search)
  return (
    <div className="w-full">
      <input
        className="w-full rounded-xl border border-gray-300 px-4 py-2"
        placeholder="Search widgets..."
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
    </div>
  )
}
