'use client';

import DataTable from '@/components/DataTable';
import { ExternalLink, Copy, Search, Eye } from 'lucide-react'
import Link from 'next/link'
import React, { useState } from 'react'

const APIKeys = () => {
    const apiKeys = [
        { name: 'james', key: '********************412b', senderIds: 'SID641912', status: 'Disabled' },
        { name: 'People event web sdk api key', key: '********************b9ef', senderIds: 'SID641912', status: 'Enabled' },
        { name: 'Auto generated', key: '********************35cd', senderIds: 'SID641912', status: 'Enabled' },
    ]

    const columns = [
        { label: 'Name', key: 'name' },
        {
            label: 'API Key', key: 'key',
            render: (value: string) => (
                <span className="flex items-center gap-2 font-mono text-gray-700 text-xs md:text-sm">
                    {value}
                    <Eye size={14} className="text-gray-400 cursor-pointer hover:text-gray-700 shrink-0" />
                    <Copy size={14} className="text-gray-400 cursor-pointer hover:text-gray-700 shrink-0" />
                </span>
            )
        },
        { label: 'Sender IDs', key: 'senderIds', centered: true },
        {
            label: 'Status', key: 'status', centered: true,
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${value === 'Enabled' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                    {value}
                </span>
            )
        },
    ]

    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 6

    const filteredApiKeys = apiKeys.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    )

    const totalPages = Math.ceil(filteredApiKeys.length / itemsPerPage)
    const paginatedApiKeys = filteredApiKeys.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-xl md:text-3xl font-semibold">API keys</h1>
                <button className="px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap self-start sm:self-auto">
                    CREATE API KEY
                </button>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage API keys</p>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-base md:text-lg font-semibold">API authentication</h2>
                    <p className="text-xs md:text-sm text-gray-600">
                        Use API keys to authenticate your applications when accessing Infobip API.
                    </p>
                    <Link href="#" className="flex items-center gap-1 text-xs md:text-sm text-blue-600 hover:underline">
                        Learn how to integrate Infobip API
                        <ExternalLink size={13} />
                    </Link>
                </div>

                <div className="flex flex-col gap-2">
                    <h2 className="text-base md:text-lg font-semibold">API docs</h2>
                    <p className="text-xs md:text-sm text-gray-600">
                        Streamline your communications with our product stack. Includes all available API endpoints and webhooks.
                    </p>
                    <Link href="#" className="flex items-center gap-1 text-xs md:text-sm text-blue-600 hover:underline">
                        Open API documentation
                        <ExternalLink size={13} />
                    </Link>
                </div>

                <div className="flex flex-col gap-2">
                    <h2 className="text-base md:text-lg font-semibold">API base URL</h2>
                    <div className="relative">
                        <input
                            type="text"
                            value="yp3v9g.api.infobip.com"
                            disabled
                            className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 text-xs md:text-sm bg-gray-50"
                        />
                        <button
                            onClick={() => navigator.clipboard.writeText('yp3v9g.api.infobip.com')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
                        >
                            <Copy size={15} />
                        </button>
                    </div>
                    <Link href="#" className="flex items-center gap-1 text-xs md:text-sm text-blue-600 hover:underline">
                        Learn more
                        <ExternalLink size={13} />
                    </Link>
                </div>
            </div>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredApiKeys.length} of {apiKeys.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={paginatedApiKeys}
                gridTemplateColumns="1fr 2fr 0.7fr 0.7fr"
            />

        </main>
    )
}

export default APIKeys