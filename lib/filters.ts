// Search and filter utilities

export interface SearchParams {
  query: string
  filters?: Record<string, string | string[] | boolean>
}

export function filterBySearch<T extends Record<string, any>>(
  items: T[],
  query: string,
  searchFields: (keyof T)[],
): T[] {
  if (!query) return items

  const lowerQuery = query.toLowerCase()
  return items.filter((item) =>
    searchFields.some((field) =>
      String(item[field] || "")
        .toLowerCase()
        .includes(lowerQuery),
    ),
  )
}

export function filterByStatus<T extends { status?: string }>(items: T[], status: string | string[] | undefined): T[] {
  if (!status) return items

  const statuses = Array.isArray(status) ? status : [status]
  return items.filter((item) => statuses.includes(item.status || ""))
}

export function filterByDateRange<T extends { date?: string | Date }>(
  items: T[],
  startDate?: Date,
  endDate?: Date,
): T[] {
  return items.filter((item) => {
    if (!item.date) return false

    const itemDate = new Date(item.date)
    if (startDate && itemDate < startDate) return false
    if (endDate && itemDate > endDate) return false

    return true
  })
}

export function sortByField<T extends Record<string, any>>(
  items: T[],
  field: keyof T,
  order: "asc" | "desc" = "asc",
): T[] {
  return [...items].sort((a, b) => {
    const aVal = a[field]
    const bVal = b[field]

    if (aVal < bVal) return order === "asc" ? -1 : 1
    if (aVal > bVal) return order === "asc" ? 1 : -1
    return 0
  })
}

export function paginateItems<T>(items: T[], page: number, itemsPerPage: number): { items: T[]; totalPages: number } {
  const totalPages = Math.ceil(items.length / itemsPerPage)
  const start = (page - 1) * itemsPerPage
  const end = start + itemsPerPage

  return {
    items: items.slice(start, end),
    totalPages,
  }
}
