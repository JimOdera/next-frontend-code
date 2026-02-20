'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2, Eye } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const Broadcasts = () => {
    const broadcasts = [
        { campaignName: 'Summer Sale Promo', customerGroup: 'VIP Customers', size: 12400, senderId: 'SID641912', message: 'Enjoy 50% off on all items...', dateTime: '2026-02-20 10:00' },
        { campaignName: 'New Product Launch', customerGroup: 'Newsletter Subscribers', size: 45000, senderId: 'SID752348', message: 'Introducing our latest product...', dateTime: '2026-02-19 14:30' },
        { campaignName: 'Flash Sale Alert', customerGroup: 'Frequent Buyers', size: 7800, senderId: 'SID641912', message: 'Limited time offer! Get 30% off...', dateTime: '2026-02-18 09:00' },
        { campaignName: 'Account Reactivation', customerGroup: 'Inactive Users', size: 8750, senderId: 'SID893421', message: 'We miss you! Come back for...', dateTime: '2026-02-17 16:00' },
        { campaignName: 'Welcome Campaign', customerGroup: 'New Signups', size: 3200, senderId: 'SID124567', message: 'Welcome to our platform! Start...', dateTime: '2026-02-16 08:00' },
        { campaignName: 'Premium Upgrade', customerGroup: 'Trial Users', size: 2100, senderId: 'SID456789', message: 'Upgrade to premium and unlock...', dateTime: '2026-02-15 11:30' },
        { campaignName: 'Event Reminder', customerGroup: 'Premium Members', size: 5600, senderId: 'SID789123', message: 'Reminder: Event tomorrow at...', dateTime: '2026-02-14 15:00' },
        { campaignName: 'Year End Deals', customerGroup: 'VIP Customers', size: 12400, senderId: 'SID641912', message: 'Exclusive year-end offers...', dateTime: '2026-02-13 10:00' },
    ]

    const [search, setSearch] = useState('')

    const filteredBroadcasts = broadcasts.filter((broadcast) =>
        broadcast.campaignName.toLowerCase().includes(search.toLowerCase()) ||
        broadcast.customerGroup.toLowerCase().includes(search.toLowerCase()) ||
        broadcast.senderId.toLowerCase().includes(search.toLowerCase())
    )

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat('en-US').format(num)
    }

    const columns = [
        { label: 'Campaign Name', key: 'campaignName' },
        { label: 'Customer Group', key: 'customerGroup' },
        {
            label: 'Size',
            key: 'size',
            render: (value: number) => (
                <span className="font-semibold text-slate-900">{formatNumber(value)}</span>
            )
        },
        { label: 'Sender ID', key: 'senderId' },
        {
            label: 'Message',
            key: 'message',
            render: (value: string) => (
                <span className="text-gray-600 truncate block max-w-xs">{value}</span>
            )
        },
        { label: 'Date & Time', key: 'dateTime' },
        {
            label: 'Actions', key: 'actions', centered: true,
            render: () => (
                <span className="flex items-center justify-center gap-3">
                    <button className="text-gray-400 hover:text-slate-700 transition-colors">
                        <Eye size={15} />
                    </button>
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
                <h1 className='text-xl md:text-3xl font-semibold'>Broadcasts</h1>
                <Link href="/admin/campaigns/broadcasts/create">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        CREATE BROADCAST
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage your broadcast campaigns</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search broadcasts..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredBroadcasts.length} of {broadcasts.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredBroadcasts}
                gridTemplateColumns="1.2fr 1.2fr 0.6fr 0.8fr 1.5fr 1fr 0.6fr"
            />

        </main>
    )
}

export default Broadcasts