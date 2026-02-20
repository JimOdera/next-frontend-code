'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2 } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const SenderIds = () => {
    const [senderIds, setSenderIds] = useState([
        { senderId: 'SID641912', company: 'Safaricom PLC', status: 'Active', createdDate: '2024-01-15', createdBy: 'admin@infobip.com' },
        { senderId: 'SID752348', company: 'Equity Bank Limited', status: 'Active', createdDate: '2024-02-20', createdBy: 'john@infobip.com' },
        { senderId: 'SID893421', company: 'Kenya Commercial Bank', status: 'Deactivated', createdDate: '2024-03-10', createdBy: 'admin@infobip.com' },
        { senderId: 'SID124567', company: 'Twiga Foods', status: 'Pending Approval', createdDate: '2024-04-05', createdBy: 'sarah@infobip.com' },
        { senderId: 'SID456789', company: 'M-KOPA Solar', status: 'Active', createdDate: '2024-05-12', createdBy: 'john@infobip.com' },
        { senderId: 'SID789123', company: 'Bamburi Cement', status: 'Active', createdDate: '2024-06-18', createdBy: 'admin@infobip.com' },
        { senderId: 'SID321654', company: 'Naivas Supermarket', status: 'Pending Approval', createdDate: '2024-07-22', createdBy: 'sarah@infobip.com' },
        { senderId: 'SID987321', company: 'Jumia Kenya', status: 'Active', createdDate: '2024-08-30', createdBy: 'admin@infobip.com' },
        { senderId: 'SID654987', company: 'East African Breweries', status: 'Deactivated', createdDate: '2024-09-14', createdBy: 'john@infobip.com' },
        { senderId: 'SID147258', company: 'Britam Holdings', status: 'Active', createdDate: '2024-10-01', createdBy: 'sarah@infobip.com' },
    ])

    const [search, setSearch] = useState('')

    const filteredSenderIds = senderIds.filter((item) =>
        item.senderId.toLowerCase().includes(search.toLowerCase()) ||
        item.company.toLowerCase().includes(search.toLowerCase()) ||
        item.createdBy.toLowerCase().includes(search.toLowerCase())
    )

    const statusStyles: Record<string, string> = {
        'Active': 'bg-emerald-100 text-emerald-700',
        'Deactivated': 'bg-red-100 text-red-600',
        'Pending Approval': 'bg-yellow-100 text-yellow-600',
    }

    const handleEdit = (updatedRow: Record<string, any>, index: number) => {
        setSenderIds(prev => {
            const next = [...prev]
            next[index] = { ...next[index], ...updatedRow }
            return next
        })
    }

    const handleDelete = (_row: Record<string, any>, index: number) => {
        setSenderIds(prev => prev.filter((_, i) => i !== index))
    }

    const columns = [
        { label: 'Sender ID', key: 'senderId', noEdit: true },
        { label: 'Company', key: 'company', noEdit: true },
        {
            label: 'Status',
            key: 'status',
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${statusStyles[value]}`}>
                    {value}
                </span>
            )
        },
        { label: 'Created Date', key: 'createdDate', noEdit: true },
        { label: 'Created By', key: 'createdBy', noEdit: true },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className='text-xl md:text-3xl font-semibold'>Sender IDs</h1>
                <Link href="/admin/sender-ids/create">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        CREATE SENDER ID
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage your sender ID directory</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search sender IDs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredSenderIds.length} of {senderIds.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredSenderIds}
                gridTemplateColumns="0.8fr 1.2fr 0.9fr 0.8fr 1fr"
                onEdit={handleEdit}
                onDelete={handleDelete}
                deleteLabel={(row) => row.senderId}
            />

        </main>
    )
}

export default SenderIds