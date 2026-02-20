'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2 } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const CustomerGroups = () => {
    const customerGroups = [
        { groupName: 'VIP Customers', contacts: 12400, lastUpdated: '2026-02-15 10:30' },
        { groupName: 'Inactive Users', contacts: 8750, lastUpdated: '2026-02-14 14:22' },
        { groupName: 'New Signups', contacts: 3200, lastUpdated: '2026-02-18 09:15' },
        { groupName: 'Premium Members', contacts: 5600, lastUpdated: '2026-02-17 16:45' },
        { groupName: 'Trial Users', contacts: 2100, lastUpdated: '2026-02-16 11:30' },
        { groupName: 'Enterprise Clients', contacts: 450, lastUpdated: '2026-02-15 08:20' },
        { groupName: 'Newsletter Subscribers', contacts: 45000, lastUpdated: '2026-02-18 07:00' },
        { groupName: 'Frequent Buyers', contacts: 7800, lastUpdated: '2026-02-17 13:10' },
        { groupName: 'Dormant Accounts', contacts: 15200, lastUpdated: '2026-02-13 15:40' },
        { groupName: 'Mobile App Users', contacts: 18900, lastUpdated: '2026-02-18 12:00' },
    ]

    const [search, setSearch] = useState('')

    const filteredGroups = customerGroups.filter((group) =>
        group.groupName.toLowerCase().includes(search.toLowerCase())
    )

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat('en-US').format(num)
    }

    const columns = [
        { label: 'Customer Group', key: 'groupName' },
        {
            label: 'Contacts',
            key: 'contacts',
            render: (value: number) => (
                <span className="font-semibold text-slate-900">{formatNumber(value)}</span>
            )
        },
        { label: 'Last Updated', key: 'lastUpdated' },
        {
            label: 'Actions', key: 'actions', centered: true,
            render: () => (
                <span className="flex items-center justify-center gap-3">
                    <button className="text-gray-400 hover:text-slate-700 transition-colors">
                        <Pencil size={15} />
                    </button>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                    </button>
                </span>
            )
        },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className='text-xl md:text-3xl font-semibold'>Customer Groups</h1>
                <div className="flex gap-2 md:gap-3 flex-wrap">
                    <Link href="/admin/customer-groups/import">
                        <button className='px-3 py-2.5 md:px-4 md:py-3 bg-white border border-slate-900 text-xs text-slate-900 font-semibold rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap'>
                            IMPORT FILE
                        </button>
                    </Link>
                    <Link href="/admin/customer-groups/customer-groups/create">
                        <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                            CREATE CUSTOMER GROUP
                        </button>
                    </Link>
                </div>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage your customer segments and groups</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search customer groups..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredGroups.length} of {customerGroups.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredGroups}
                gridTemplateColumns="1.5fr 0.8fr 1fr 0.5fr"
            />

        </main>
    )
}

export default CustomerGroups