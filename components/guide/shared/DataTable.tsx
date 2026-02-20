interface DataTableProps {
    headers?: string[];
    rows: (string | React.ReactNode)[][];
    /** Highlight first column in monospace (good for field names / codes) */
    monoFirstCol?: boolean;
}

/**
 * Compact reference table used in steps for rate limits, field descriptions, etc.
 *
 * Usage:
 *   <DataTable
 *     headers={["Field", "Description"]}
 *     monoFirstCol
 *     rows={[
 *       ["messageId", "Unique message ID"],
 *       ["status.name", "Final delivery status"],
 *     ]}
 *   />
 */
export function DataTable({ headers, rows, monoFirstCol = false }: DataTableProps) {
    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            {headers && (
                <div className={`grid bg-gray-50 border-b border-gray-200`} style={{ gridTemplateColumns: `repeat(${headers.length}, minmax(0, 1fr))` }}>
                    {headers.map((h) => (
                        <div key={h} className="px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            {h}
                        </div>
                    ))}
                </div>
            )}
            <div className="divide-y divide-gray-100">
                {rows.map((row, i) => (
                    <div
                        key={i}
                        className={`grid hover:bg-gray-50 transition-colors`}
                        style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0, 1fr))` }}
                    >
                        {row.map((cell, j) => (
                            <div
                                key={j}
                                className={`px-4 py-2.5 text-xs ${j === 0 && monoFirstCol ? "font-mono text-violet-700 whitespace-nowrap" : "text-gray-600"}`}
                            >
                                {cell}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
