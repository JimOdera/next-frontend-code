'use client';

import { ChevronLeft, ChevronRight, Pencil, Trash2, X } from 'lucide-react';
import React, { useState } from 'react'

type Column = {
    label: string
    key: string
    centered?: boolean
    render?: (value: any, row: any) => React.ReactNode
    /** If true, this field will be excluded from the edit modal form */
    noEdit?: boolean
}

type Props = {
    columns: Column[]
    data: Record<string, any>[]
    gridTemplateColumns: string
    itemsPerPage?: number
    showPagination?: boolean
    /** Provide to enable the edit action button + modal */
    onEdit?: (updatedRow: Record<string, any>, index: number) => void
    /** Provide to enable the delete action button + modal */
    onDelete?: (row: Record<string, any>, index: number) => void
    /** Optional label shown in delete modal, e.g. row.campaignName */
    deleteLabel?: (row: Record<string, any>) => string
}

/* ─── Delete Confirmation Modal ─── */
const DeleteModal = ({
    row,
    label,
    onConfirm,
    onCancel,
}: {
    row: Record<string, any>
    label?: string
    onConfirm: () => void
    onCancel: () => void
}) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />

        <div className="relative z-10 bg-white rounded-xl shadow-xl w-full max-w-sm mx-4 p-6">
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 mx-auto mb-4">
                <Trash2 className="text-red-500" size={20} />
            </div>

            <h2 className="text-center text-base font-semibold text-slate-900 mb-1">Delete this item?</h2>
            {label && (
                <p className="text-center text-sm text-gray-500 mb-5">
                    <span className="font-medium text-slate-700">"{label}"</span> will be permanently removed.
                </p>
            )}
            {!label && (
                <p className="text-center text-sm text-gray-500 mb-5">This action cannot be undone.</p>
            )}

            <div className="flex gap-3">
                <button
                    onClick={onCancel}
                    className="flex-1 px-4 py-2.5 text-sm font-medium border border-gray-200 text-slate-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    className="flex-1 px-4 py-2.5 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    Delete
                </button>
            </div>
        </div>
    </div>
)

/* ─── Edit Modal ─── */
const EditModal = ({
    row,
    columns,
    onSave,
    onCancel,
}: {
    row: Record<string, any>
    columns: Column[]
    onSave: (updated: Record<string, any>) => void
    onCancel: () => void
}) => {
    const editableColumns = columns.filter(
        (col) => col.key !== 'actions' && !col.noEdit && !col.render
    )

    const [form, setForm] = useState<Record<string, any>>({ ...row })

    const handleChange = (key: string, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }))
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />

            <div className="relative z-10 bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h2 className="text-base font-semibold text-slate-900">Edit Entry</h2>
                    <button
                        onClick={onCancel}
                        className="text-gray-400 hover:text-slate-700 transition-colors p-1 rounded-md hover:bg-gray-100"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Form */}
                <div className="px-6 py-5 space-y-4 max-h-[60vh] overflow-y-auto">
                    {editableColumns.map((col) => (
                        <div key={col.key}>
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide mb-1.5">
                                {col.label}
                            </label>
                            <input
                                type="text"
                                value={form[col.key] ?? ''}
                                onChange={(e) => handleChange(col.key, e.target.value)}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-100 transition"
                            />
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
                    <button
                        onClick={onCancel}
                        className="flex-1 px-4 py-2.5 text-sm font-medium border border-gray-200 text-slate-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave(form)}
                        className="flex-1 px-4 py-2.5 text-sm font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    )
}

/* ─── Main DataTable ─── */
const DataTable = ({
    columns,
    data,
    gridTemplateColumns,
    itemsPerPage = 6,
    showPagination = true,
    onEdit,
    onDelete,
    deleteLabel,
}: Props) => {
    const hasActions = !!onEdit || !!onDelete

    // Build final columns — append an Actions column automatically if needed,
    // but skip it if the consumer already defined one manually.
    const hasManualActions = columns.some((c) => c.key === 'actions')
    const finalColumns: Column[] = hasActions && !hasManualActions
        ? [
            ...columns,
            {
                label: 'Actions',
                key: '__actions__',
                centered: true,
                noEdit: true,
            },
        ]
        : columns

    // Compute grid template — add a small actions column if auto-injected
    const finalGrid =
        hasActions && !hasManualActions
            ? `${gridTemplateColumns} 0.5fr`
            : gridTemplateColumns

    const gridStyle = { display: 'grid', gridTemplateColumns: finalGrid }

    const [currentPage, setCurrentPage] = useState(1)
    const [deleteTarget, setDeleteTarget] = useState<{ row: Record<string, any>; index: number } | null>(null)
    const [editTarget, setEditTarget] = useState<{ row: Record<string, any>; index: number } | null>(null)

    const totalPages = Math.ceil(data.length / itemsPerPage)
    const pageOffset = (currentPage - 1) * itemsPerPage
    const paginated = showPagination ? data.slice(pageOffset, pageOffset + itemsPerPage) : data

    const handleDeleteConfirm = () => {
        if (deleteTarget) {
            onDelete?.(deleteTarget.row, deleteTarget.index)
            setDeleteTarget(null)
        }
    }

    const handleEditSave = (updated: Record<string, any>) => {
        if (editTarget) {
            onEdit?.(updated, editTarget.index)
            setEditTarget(null)
        }
    }

    return (
        <>
            <div className="w-full">
                <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                    <div className="min-w-[540px] md:min-w-0">

                        {/* Header Row */}
                        <div
                            style={gridStyle}
                            className="text-xs font-medium text-gray-500 uppercase tracking-wide px-3 pb-2 md:px-4"
                        >
                            {finalColumns.map((col) => (
                                <span key={col.key} className={col.centered ? 'text-center' : ''}>
                                    {col.label}
                                </span>
                            ))}
                        </div>

                        {/* Data Rows */}
                        <div className="space-y-1.5 md:space-y-2 mt-2">
                            {paginated.length > 0 ? paginated.map((row, i) => {
                                const globalIndex = pageOffset + i
                                return (
                                    <div
                                        key={i}
                                        style={gridStyle}
                                        className="items-center bg-white border border-gray-200 rounded-lg px-3 py-3 md:px-4 md:py-4 text-xs md:text-sm hover:shadow-sm transition-shadow"
                                    >
                                        {finalColumns.map((col) => {
                                            if (col.key === '__actions__') {
                                                return (
                                                    <span key={col.key} className="flex items-center justify-center gap-3">
                                                        {onEdit && (
                                                            <button
                                                                onClick={() => setEditTarget({ row, index: globalIndex })}
                                                                className="text-gray-400 hover:text-slate-700 transition-colors"
                                                                title="Edit"
                                                            >
                                                                <Pencil size={15} />
                                                            </button>
                                                        )}
                                                        {onDelete && (
                                                            <button
                                                                onClick={() => setDeleteTarget({ row, index: globalIndex })}
                                                                className="text-gray-400 hover:text-red-500 transition-colors"
                                                                title="Delete"
                                                            >
                                                                <Trash2 size={15} />
                                                            </button>
                                                        )}
                                                    </span>
                                                )
                                            }
                                            return (
                                                <span
                                                    key={col.key}
                                                    className={`${col.centered ? 'flex justify-center' : ''} truncate`}
                                                >
                                                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                                                </span>
                                            )
                                        })}
                                    </div>
                                )
                            }) : (
                                <div className="text-center py-8 text-xs md:text-sm text-gray-500">
                                    No data found.
                                </div>
                            )}
                        </div>

                    </div>
                </div>

                {/* Pagination */}
                {showPagination && totalPages > 0 && (
                    <div className="flex flex-col gap-2 mt-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs md:text-sm text-gray-600">
                            {data.length === 0 ? 'No results found' : (
                                <>
                                    Showing {pageOffset + 1}–{Math.min(pageOffset + itemsPerPage, data.length)} of {data.length}
                                </>
                            )}
                        </p>
                        <div className="flex items-center gap-1.5 md:gap-2">
                            <button
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`p-1.5 px-2.5 md:p-2 md:px-3 border rounded-sm ${currentPage === 1 ? 'text-gray-300 border-gray-200 cursor-not-allowed' : 'text-slate-700 border-slate-300 hover:bg-slate-50'}`}
                            >
                                <ChevronLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .filter(page => page >= Math.max(1, currentPage - 1) && page <= Math.min(totalPages, currentPage + 1))
                                .map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`px-2.5 py-1 md:px-3 md:py-1 border rounded text-xs md:text-sm ${currentPage === page ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
                                    >
                                        {page}
                                    </button>
                                ))}

                            <button
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className={`p-1.5 px-2.5 md:p-2 md:px-3 border rounded-sm ${currentPage === totalPages || totalPages === 0 ? 'text-gray-300 border-gray-200 cursor-not-allowed' : 'text-slate-700 border-slate-300 hover:bg-slate-50'}`}
                            >
                                <ChevronRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Modal */}
            {deleteTarget && (
                <DeleteModal
                    row={deleteTarget.row}
                    label={deleteLabel?.(deleteTarget.row)}
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}

            {/* Edit Modal */}
            {editTarget && (
                <EditModal
                    row={editTarget.row}
                    columns={columns}
                    onSave={handleEditSave}
                    onCancel={() => setEditTarget(null)}
                />
            )}
        </>
    )
}

export default DataTable