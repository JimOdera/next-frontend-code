'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2 } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const Companies = () => {
    const companies = [
        { name: 'Safaricom PLC', location: 'Nairobi, Kenya', email: 'info@safaricom.co.ke', telephone: '+254 722 000000', entityType: 'Public Limited', createdDate: '2024-01-15' },
        { name: 'Equity Bank Limited', location: 'Nairobi, Kenya', email: 'contact@equitybank.co.ke', telephone: '+254 763 063000', entityType: 'Public Limited', createdDate: '2024-02-20' },
        { name: 'Kenya Commercial Bank', location: 'Nairobi, Kenya', email: 'customercare@kcb.co.ke', telephone: '+254 711 087000', entityType: 'Public Limited', createdDate: '2024-03-10' },
        { name: 'Twiga Foods', location: 'Nairobi, Kenya', email: 'hello@twiga.com', telephone: '+254 709 930000', entityType: 'Private Limited', createdDate: '2024-04-05' },
        { name: 'M-KOPA Solar', location: 'Nairobi, Kenya', email: 'support@m-kopa.com', telephone: '+254 790 000000', entityType: 'Private Limited', createdDate: '2024-05-12' },
        { name: 'Bamburi Cement', location: 'Mombasa, Kenya', email: 'info@bamburi.co.ke', telephone: '+254 41 234 9711', entityType: 'Public Limited', createdDate: '2024-06-18' },
        { name: 'Naivas Supermarket', location: 'Nairobi, Kenya', email: 'customercare@naivas.co.ke', telephone: '+254 709 974000', entityType: 'Private Limited', createdDate: '2024-07-22' },
        { name: 'Jumia Kenya', location: 'Nairobi, Kenya', email: 'support@jumia.co.ke', telephone: '+254 709 164000', entityType: 'Private Limited', createdDate: '2024-08-30' },
        { name: 'East African Breweries', location: 'Nairobi, Kenya', email: 'info@eabl.com', telephone: '+254 20 280 5000', entityType: 'Public Limited', createdDate: '2024-09-14' },
        { name: 'Britam Holdings', location: 'Nairobi, Kenya', email: 'contact@britam.com', telephone: '+254 20 289 6000', entityType: 'Public Limited', createdDate: '2024-10-01' },
        { name: 'Co-operative Bank of Kenya', location: 'Nairobi, Kenya', email: 'info@co-opbank.co.ke', telephone: '+254 711 049000', entityType: 'Public Limited', createdDate: '2024-10-15' },
        { name: 'Kenya Airways', location: 'Nairobi, Kenya', email: 'customer.relations@kenya-airways.com', telephone: '+254 20 327 4747', entityType: 'Public Limited', createdDate: '2024-11-03' },
        { name: 'Tuskys Supermarket', location: 'Nakuru, Kenya', email: 'info@tuskys.com', telephone: '+254 709 962000', entityType: 'Private Limited', createdDate: '2024-11-20' },
        { name: 'Uchumi Supermarkets', location: 'Nairobi, Kenya', email: 'customercare@uchumi.co.ke', telephone: '+254 20 315 5000', entityType: 'Public Limited', createdDate: '2024-12-05' },
        { name: 'Cellulant Corporation', location: 'Nairobi, Kenya', email: 'hello@cellulant.com', telephone: '+254 709 978000', entityType: 'Private Limited', createdDate: '2025-01-12' },
    ]

    const [search, setSearch] = useState('')

    const filteredCompanies = companies.filter((company) =>
        company.name.toLowerCase().includes(search.toLowerCase()) ||
        company.location.toLowerCase().includes(search.toLowerCase()) ||
        company.email.toLowerCase().includes(search.toLowerCase())
    )

    const columns = [
        { label: 'Company Name', key: 'name' },
        { label: 'Location', key: 'location' },
        { label: 'Email', key: 'email' },
        { label: 'Telephone', key: 'telephone' },
        { label: 'Entity Type', key: 'entityType' },
        { label: 'Created Date', key: 'createdDate' },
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
                <h1 className='text-xl md:text-3xl font-semibold'>Companies</h1>
                <Link href="/admin/manage-companies/create">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        ADD COMPANY
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage your company directory</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search companies..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredCompanies.length} of {companies.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredCompanies}
                gridTemplateColumns="1.2fr 1fr 1.2fr 1fr 0.9fr 0.8fr 0.5fr"
            />

        </main>
    )
}

export default Companies