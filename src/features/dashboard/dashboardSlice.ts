
import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit'
import type { DashboardState, Widget } from '@/types'
import seed from '@/data/seed.json'

const initialState: DashboardState = {
  categories: seed.categories,
  search: ''
}

type AddWidgetPayload = { categoryId: string; title: string; text: string }
type RemoveWidgetPayload = { categoryId: string; widgetId: string }
type ToggleWidgetPayload = { categoryId: string; widgetId: string; include: boolean }

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    addWidget(state, action: PayloadAction<AddWidgetPayload>) {
      const { categoryId, title, text } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (!cat) return
      const widget: Widget = { id: nanoid(), title, text }
      cat.widgets.push(widget)
    },
    removeWidget(state, action: PayloadAction<RemoveWidgetPayload>) {
      const { categoryId, widgetId } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (!cat) return
      cat.widgets = cat.widgets.filter(w => w.id !== widgetId)
    },
    toggleWidget(state, action: PayloadAction<ToggleWidgetPayload>) {
      const { categoryId, widgetId, include } = action.payload
      const cat = state.categories.find(c => c.id === categoryId)
      if (!cat) return
      const exists = cat.widgets.some(w => w.id === widgetId)
      if (!include && exists) {
        cat.widgets = cat.widgets.filter(w => w.id != widgetId)
      }
      // For a real system, you'd move from a pool; here toggle is remove-only if unchecked.
    }
  }
})

export const { setSearch, addWidget, removeWidget, toggleWidget } = dashboardSlice.actions
export default dashboardSlice.reducer
