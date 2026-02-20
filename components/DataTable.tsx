'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState } from 'react'

type Column = {
    label: string
    key: string
    centered?: boolean
    render?: (value: any, row: any) => React.ReactNode
}

type Props = {
    columns: Column[]
    data: Record<string, any>[]
    gridTemplateColumns: string
    itemsPerPage?: number
    showPagination?: boolean
}

const DataTable = ({ columns, data, gridTemplateColumns, itemsPerPage = 6, showPagination = true }: Props) => {
    const gridStyle = { display: 'grid', gridTemplateColumns }

    const [currentPage, setCurrentPage] = useState(1)

    const totalPages = Math.ceil(data.length / itemsPerPage)
    const paginated = showPagination
        ? data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
        : data

    return (
        <div className="w-full">
            {/* Scroll wrapper — allows horizontal scroll on small screens */}
            <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                <div className="min-w-[540px] md:min-w-0">

                    {/* Header Row */}
                    <div
                        style={gridStyle}
                        className="text-xs font-medium text-gray-500 uppercase tracking-wide px-3 pb-2 md:px-4"
                    >
                        {columns.map((col) => (
                            <span key={col.key} className={col.centered ? 'text-center' : ''}>
                                {col.label}
                            </span>
                        ))}
                    </div>

                    {/* Data Rows */}
                    <div className="space-y-1.5 md:space-y-2 mt-2">
                        {paginated.length > 0 ? paginated.map((row, i) => (
                            <div
                                key={i}
                                style={gridStyle}
                                className="items-center bg-white border border-gray-200 rounded-lg px-3 py-3 md:px-4 md:py-4 text-xs md:text-sm hover:shadow-sm transition-shadow"
                            >
                                {columns.map((col) => (
                                    <span
                                        key={col.key}
                                        className={`${col.centered ? 'flex justify-center' : ''} truncate`}
                                    >
                                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                                    </span>
                                ))}
                            </div>
                        )) : (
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
                                Showing {(currentPage - 1) * itemsPerPage + 1}–{Math.min(currentPage * itemsPerPage, data.length)} of {data.length}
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
    )
}

export default DataTable