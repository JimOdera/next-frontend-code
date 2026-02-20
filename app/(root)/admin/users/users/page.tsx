'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2 } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const Users = () => {
    const users = [
        { id: 1, name: 'John Kamau', email: 'john.kamau@infobip.com', company: 'Safaricom PLC', allowedSenderIds: 'SID641912, SID752348', role: 'Admin' },
        { id: 2, name: 'Sarah Wanjiku', email: 'sarah.w@infobip.com', company: 'Equity Bank Limited', allowedSenderIds: 'SID752348', role: 'User' },
        { id: 3, name: 'Peter Omondi', email: 'peter.o@infobip.com', company: 'Kenya Commercial Bank', allowedSenderIds: 'SID893421, SID124567', role: 'User' },
        { id: 4, name: 'Mary Achieng', email: 'mary.a@infobip.com', company: 'Twiga Foods', allowedSenderIds: 'SID124567', role: 'Manager' },
        { id: 5, name: 'David Kipchoge', email: 'david.k@infobip.com', company: 'M-KOPA Solar', allowedSenderIds: 'SID456789, SID789123', role: 'Admin' },
        { id: 6, name: 'Grace Muthoni', email: 'grace.m@infobip.com', company: 'Bamburi Cement', allowedSenderIds: 'SID789123', role: 'User' },
        { id: 7, name: 'James Otieno', email: 'james.o@infobip.com', company: 'Naivas Supermarket', allowedSenderIds: 'SID321654, SID987321', role: 'Manager' },
        { id: 8, name: 'Ruth Nyambura', email: 'ruth.n@infobip.com', company: 'Jumia Kenya', allowedSenderIds: 'SID987321', role: 'User' },
        { id: 9, name: 'Michael Odhiambo', email: 'michael.o@infobip.com', company: 'East African Breweries', allowedSenderIds: 'SID654987, SID147258', role: 'Admin' },
        { id: 10, name: 'Anne Wambui', email: 'anne.w@infobip.com', company: 'Britam Holdings', allowedSenderIds: 'SID147258', role: 'User' },
    ]

    const [search, setSearch] = useState('')

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.company.toLowerCase().includes(search.toLowerCase()) ||
        user.role.toLowerCase().includes(search.toLowerCase())
    )

    const roleStyles: Record<string, string> = {
        'Admin': 'bg-purple-100 text-purple-700',
        'Manager': 'bg-blue-100 text-blue-700',
        'User': 'bg-gray-100 text-gray-700',
    }

    const columns = [
        { label: '#ID', key: 'id' },
        { label: 'Name', key: 'name' },
        { label: 'Email', key: 'email' },
        { label: 'Company', key: 'company' },
        { label: 'Allowed Sender IDs', key: 'allowedSenderIds' },
        {
            label: 'Role', key: 'role',
            render: (value: string) => (
                <span className={`px-2 py-1 text-xs font-semibold rounded-md ${roleStyles[value]}`}>
                    {value}
                </span>
            )
        },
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
                <h1 className='text-xl md:text-3xl font-semibold'>Users</h1>
                <Link href="/admin/users/users/create">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        ADD USER
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">Manage user accounts and permissions</p>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredUsers.length} of {users.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredUsers}
                gridTemplateColumns="0.4fr 1fr 1.2fr 1fr 1fr 0.6fr 0.5fr"
            />

        </main>
    )
}

export default Users