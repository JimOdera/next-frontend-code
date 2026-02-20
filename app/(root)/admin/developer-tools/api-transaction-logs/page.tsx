'use client';

import React, { useState } from 'react'
import { Search } from 'lucide-react'
import DataTable from '@/components/DataTable'

const ApiTransactionsLog = () => {
    const transactions = [
        { date: '2026-02-18 14:32:15', type: 'SMS', method: 'POST', requestPath: '/sms/2/text/advanced', requestIp: '102.213.45.67', status: '200' },
        { date: '2026-02-18 14:31:42', type: 'SMS', method: 'GET', requestPath: '/sms/1/logs', requestIp: '102.213.45.67', status: '200' },
        { date: '2026-02-18 14:30:18', type: 'WhatsApp', method: 'POST', requestPath: '/whatsapp/1/message/text', requestIp: '41.90.123.45', status: '201' },
        { date: '2026-02-18 14:29:55', type: 'Email', method: 'POST', requestPath: '/email/2/send', requestIp: '197.156.78.90', status: '200' },
        { date: '2026-02-18 14:28:33', type: 'SMS', method: 'POST', requestPath: '/sms/2/text/advanced', requestIp: '102.213.45.67', status: '400' },
        { date: '2026-02-18 14:27:11', type: 'Voice', method: 'POST', requestPath: '/tts/3/single', requestIp: '41.90.123.45', status: '200' },
        { date: '2026-02-18 14:26:49', type: 'SMS', method: 'GET', requestPath: '/sms/1/inbox/reports', requestIp: '197.156.78.90', status: '200' },
        { date: '2026-02-18 14:25:27', type: 'WhatsApp', method: 'POST', requestPath: '/whatsapp/1/message/template', requestIp: '102.213.45.67', status: '500' },
        { date: '2026-02-18 14:24:05', type: 'SMS', method: 'POST', requestPath: '/sms/2/text/single', requestIp: '41.90.123.45', status: '200' },
        { date: '2026-02-18 14:23:42', type: 'Email', method: 'GET', requestPath: '/email/1/reports', requestIp: '197.156.78.90', status: '200' },
        { date: '2026-02-18 14:22:20', type: 'SMS', method: 'POST', requestPath: '/sms/2/text/advanced', requestIp: '102.213.45.67', status: '201' },
        { date: '2026-02-18 14:21:58', type: 'Voice', method: 'POST', requestPath: '/tts/3/advanced', requestIp: '41.90.123.45', status: '200' },
        { date: '2026-02-18 14:20:36', type: 'WhatsApp', method: 'GET', requestPath: '/whatsapp/1/templates', requestIp: '197.156.78.90', status: '200' },
        { date: '2026-02-18 14:19:14', type: 'SMS', method: 'POST', requestPath: '/sms/2/text/advanced', requestIp: '102.213.45.67', status: '403' },
        { date: '2026-02-18 14:18:52', type: 'Email', method: 'POST', requestPath: '/email/2/send', requestIp: '41.90.123.45', status: '200' },
    ]

    const [search, setSearch] = useState('')

    const filteredTransactions = transactions.filter((item) =>
        item.type.toLowerCase().includes(search.toLowerCase()) ||
        item.method.toLowerCase().includes(search.toLowerCase()) ||
        item.requestPath.toLowerCase().includes(search.toLowerCase()) ||
        item.requestIp.includes(search) ||
        item.status.includes(search)
    )

    const typeStyles: Record<string, string> = {
        'SMS': 'bg-blue-100 text-blue-700',
        'WhatsApp': 'bg-green-100 text-green-700',
        'Email': 'bg-purple-100 text-purple-700',
        'Voice': 'bg-orange-100 text-orange-700',
    }

    const methodStyles: Record<string, string> = {
        'GET': 'bg-emerald-100 text-emerald-700',
        'POST': 'bg-blue-100 text-blue-700',
        'PUT': 'bg-yellow-100 text-yellow-700',
        'DELETE': 'bg-red-100 text-red-700',
    }

    const getStatusStyle = (status: string) => {
        const code = parseInt(status)
        if (code >= 200 && code < 300) return 'bg-emerald-100 text-emerald-700'
        if (code >= 400 && code < 500) return 'bg-yellow-100 text-yellow-700'
        if (code >= 500) return 'bg-red-100 text-red-700'
        return 'bg-gray-100 text-gray-700'
    }

    const columns = [
        { label: 'Date', key: 'date' },
        {
            label: 'Type', key: 'type',
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${typeStyles[value]}`}>
                    {value}
                </span>
            )
        },
        {
            label: 'Method', key: 'method',
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${methodStyles[value]}`}>
                    {value}
                </span>
            )
        },
        { label: 'Request Path', key: 'requestPath' },
        { label: 'Request IP', key: 'requestIp' },
        {
            label: 'Status', key: 'status', centered: true,
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${getStatusStyle(value)}`}>
                    {value}
                </span>
            )
        },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <h1 className='text-xl md:text-3xl font-semibold'>API Transactions Log</h1>

            <p className="text-xs md:text-sm text-gray-600">Monitor all API requests and responses</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredTransactions.length} of {transactions.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredTransactions}
                gridTemplateColumns="1.2fr 0.6fr 0.5fr 1.5fr 0.8fr 0.5fr"
            />

        </main>
    )
}

export default ApiTransactionsLog