'use client';

import React, { useState } from 'react'
import { Search, Trash2 } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const DoNotDisturb = () => {
    const blacklistedMembers = [
        { groupName: 'VIP Customers', number: '+254 722 123456', comment: 'Customer requested no marketing', dateTime: '2026-02-15 10:30' },
        { groupName: 'New Signups', number: '+254 733 234567', comment: 'Opted out via email', dateTime: '2026-02-14 14:22' },
        { groupName: 'Premium Members', number: '+254 711 345678', comment: 'GDPR request', dateTime: '2026-02-18 09:15' },
        { groupName: 'Trial Users', number: '+254 700 456789', comment: 'Number belongs to competitor', dateTime: '2026-02-17 16:45' },
        { groupName: 'Newsletter Subscribers', number: '+254 722 567890', comment: 'Multiple spam complaints', dateTime: '2026-02-16 11:30' },
        { groupName: 'VIP Customers', number: '+254 733 678901', comment: 'User blocked sender', dateTime: '2026-02-15 08:20' },
        { groupName: 'Frequent Buyers', number: '+254 711 789012', comment: 'Privacy concerns raised', dateTime: '2026-02-18 07:00' },
        { groupName: 'Mobile App Users', number: '+254 700 890123', comment: 'Invalid number reported', dateTime: '2026-02-17 13:10' },
        { groupName: 'Enterprise Clients', number: '+254 722 901234', comment: 'Corporate policy - no SMS', dateTime: '2026-02-13 15:40' },
        { groupName: 'Inactive Users', number: '+254 733 012345', comment: 'Requested removal from all lists', dateTime: '2026-02-18 12:00' },
    ]

    const [search, setSearch] = useState('')

    const filteredMembers = blacklistedMembers.filter((member) =>
        member.groupName.toLowerCase().includes(search.toLowerCase()) ||
        member.number.includes(search) ||
        member.comment.toLowerCase().includes(search.toLowerCase())
    )

    const columns = [
        { label: 'Group Name', key: 'groupName' },
        { label: 'Number', key: 'number' },
        { label: 'Comment', key: 'comment' },
        { label: 'Date & Time', key: 'dateTime' },
        {
            label: 'Actions', key: 'actions', centered: true,
            render: () => (
                <span className="flex items-center justify-center gap-3">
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
                <h1 className='text-xl md:text-3xl font-semibold'>Blacklisted Members</h1>
                <Link href="/admin/customer-groups/do-not-disturb/add">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        ADD TO BLACKLIST
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage contacts who have opted out or should not be contacted</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search blacklisted members..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredMembers.length} of {blacklistedMembers.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredMembers}
                gridTemplateColumns="1fr 1fr 1.5fr 1fr 0.5fr"
            />

        </main>
    )
}

export default DoNotDisturb