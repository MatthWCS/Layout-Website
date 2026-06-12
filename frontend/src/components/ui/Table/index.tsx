import { useState } from "react"
import { Button } from "@ui"

interface Column<T> {
    key: keyof T | string
    label: string
    sortable?: boolean
    render?: (row: T) => React.ReactNode
}

interface Action<T> {
    label: string
    onClick: (row: T) => void
    variant?: string
    hidden?: (row: T) => boolean
}

interface TableProps<T> {
    data: T[]
    columns: Column<T>[]
    actions?: Action<T>[]
    pagination?: {
        page: number
        limit: number
        total: number
        pages: number
        onPageChange: (page: number) => void
    }
}

type SortDirection = "asc" | "desc"

export const Table = <T extends { id: string | number }>({
    data,
    columns,
    actions,
    pagination,
}: TableProps<T>) => {
    const [sortKey, setSortKey] = useState<string | null>(null)
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

    const handleSort = (key: string) => {
        if (sortKey === key) {
            setSortDirection(prev => prev === "asc" ? "desc" : "asc")
        } else {
            setSortKey(key)
            setSortDirection("asc")
        }
    }

    const sortedData = [...data].sort((a, b) => {
        if (!sortKey) return 0
        const aVal = (a as Record<string, unknown>)[sortKey]
        const bVal = (b as Record<string, unknown>)[sortKey]
        if (aVal === null || aVal === undefined) return 1
        if (bVal === null || bVal === undefined) return -1
        if (aVal < bVal) return sortDirection === "asc" ? -1 : 1
        if (aVal > bVal) return sortDirection === "asc" ? 1 : -1
        return 0
    })

    return (
        <div className="flex flex-col gap-4">
            <div className="overflow-x-auto rounded-lg">
                <table className="table table-zebra w-full">
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={String(col.key)}
                                    className={col.sortable ? "cursor-pointer select-none hover:bg-base-200" : ""}
                                    onClick={() => col.sortable && handleSort(String(col.key))}
                                >
                                    <span className="flex items-center gap-1">
                                        {col.label}
                                        {col.sortable && sortKey === String(col.key) && (
                                            <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                                        )}
                                    </span>
                                </th>
                            ))}
                            {actions && <th>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center text-base-content/60 py-8">
                                    Aucun résultat
                                </td>
                            </tr>
                        ) : (
                            sortedData.map((row) => (
                                <tr key={row.id}>
                                    {columns.map((col) => (
                                        <td key={String(col.key)}>
                                            {col.render
                                                ? col.render(row)
                                                : String((row as Record<string, unknown>)[String(col.key)] ?? "—")}
                                        </td>
                                    ))}
                                    {actions && (
                                        <td>
                                            <div className="flex gap-2">
                                                {actions
                                                    .filter(action => !action.hidden?.(row))
                                                    .map((action, index) => (
                                                        <Button
                                                            key={index}
                                                            text={action.label}
                                                            variant={action.variant}
                                                            onClick={() => action.onClick(row)}
                                                        />
                                                    ))}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
                <div className="flex justify-center items-center gap-2">
                    <Button
                        text="«"
                        variant="btn-ghost btn-sm"
                        onClick={() => pagination.onPageChange(pagination.page - 1)}
                        disabled={pagination.page === 1}
                    />
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                        <button
                            key={p}
                            className={`btn btn-sm ${p === pagination.page ? "btn-primary" : "btn-ghost"}`}
                            onClick={() => pagination.onPageChange(p)}
                        >
                            {p}
                        </button>
                    ))}
                    <Button
                        text="»"
                        variant="btn-ghost btn-sm"
                        onClick={() => pagination.onPageChange(pagination.page + 1)}
                        disabled={pagination.page === pagination.pages}
                    />
                </div>
            )}
        </div>
    )
}