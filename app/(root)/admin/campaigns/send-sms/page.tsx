'use client';

import React, { useState } from 'react'
import { Search } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const SendSMS = () => {
    const [smsRecords, setSmsRecords] = useState([
        { contact: '+254 722 123456', senderId: 'SID641912', message: 'Your verification code is 123456', dateTime: '2026-02-18 14:30', sentBy: 'admin@infobip.com', deliveryStatus: 'Delivered' },
        { contact: '+254 733 234567', senderId: 'SID752348', message: 'Your order has been confirmed', dateTime: '2026-02-18 14:25', sentBy: 'john@infobip.com', deliveryStatus: 'Delivered' },
        { contact: '+254 711 345678', senderId: 'SID893421', message: 'Payment received successfully', dateTime: '2026-02-18 14:20', sentBy: 'sarah@infobip.com', deliveryStatus: 'Failed' },
        { contact: '+254 700 456789', senderId: 'SID124567', message: 'Your appointment is tomorrow at 10 AM', dateTime: '2026-02-18 14:15', sentBy: 'admin@infobip.com', deliveryStatus: 'Delivered' },
        { contact: '+254 722 567890', senderId: 'SID456789', message: 'Thank you for your purchase', dateTime: '2026-02-18 14:10', sentBy: 'john@infobip.com', deliveryStatus: 'Pending' },
        { contact: '+254 733 678901', senderId: 'SID789123', message: 'Your package will arrive today', dateTime: '2026-02-18 14:05', sentBy: 'sarah@infobip.com', deliveryStatus: 'Delivered' },
        { contact: '+254 711 789012', senderId: 'SID321654', message: 'Password reset link sent to email', dateTime: '2026-02-18 14:00', sentBy: 'admin@infobip.com', deliveryStatus: 'Delivered' },
        { contact: '+254 700 890123', senderId: 'SID987321', message: 'Your subscription expires in 3 days', dateTime: '2026-02-18 13:55', sentBy: 'john@infobip.com', deliveryStatus: 'Failed' },
    ])

    const [search, setSearch] = useState('')

    const filteredSMS = smsRecords.filter((sms) =>
        sms.contact.includes(search) ||
        sms.senderId.toLowerCase().includes(search.toLowerCase()) ||
        sms.message.toLowerCase().includes(search.toLowerCase()) ||
        sms.sentBy.toLowerCase().includes(search.toLowerCase())
    )

    const statusStyles: Record<string, string> = {
        'Delivered': 'bg-emerald-100 text-emerald-700',
        'Pending': 'bg-yellow-100 text-yellow-600',
        'Failed': 'bg-red-100 text-red-600',
    }

    const handleEdit = (updatedRow: Record<string, any>, index: number) => {
        setSmsRecords((prev) => {
            const next = [...prev]
            next[index] = { ...next[index], ...updatedRow }
            return next
        })
    }

    const handleDelete = (_row: Record<string, any>, index: number) => {
        setSmsRecords((prev) => prev.filter((_, i) => i !== index))
    }

    const columns = [
        { label: 'Contact', key: 'contact' },
        { label: 'Sender ID', key: 'senderId' },
        {
            label: 'Message',
            key: 'message',
            render: (value: string) => (
                <span className="text-gray-600 truncate block max-w-xs">{value}</span>
            )
        },
        { label: 'Date & Time', key: 'dateTime' },
        { label: 'Sent By', key: 'sentBy' },
        {
            label: 'Delivery Status',
            key: 'deliveryStatus',
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${statusStyles[value]}`}>
                    {value}
                </span>
            )
        },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className='text-xl md:text-3xl font-semibold'>Send SMS</h1>
                <Link href="/admin/campaigns/send-sms/create">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        SEND SINGLE SMS
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">View and manage single SMS messages</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search SMS..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredSMS.length} of {smsRecords.length}
                </p>
            </div>

            {/* Table — delete only, no edit */}
            <DataTable
                columns={columns}
                data={filteredSMS}
                gridTemplateColumns="0.9fr 0.7fr 1.5fr 1fr 1fr 0.8fr"
                onEdit={handleEdit}
                onDelete={handleDelete}
                deleteLabel={(row) => row.contact}
            />

        </main>
    )
}

export default SendSMS