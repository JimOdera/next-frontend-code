'use client';

import React, { useState } from 'react'
import { Search, Pencil, Trash2, Users as UsersIcon } from 'lucide-react'
import DataTable from '@/components/DataTable'
import Link from 'next/link'

const UserGroups = () => {
    const users = [
        { name: 'John Kamau', email: 'john.kamau@infobip.com', company: 'Safaricom PLC', role: 'Admin' },
        { name: 'Sarah Wanjiku', email: 'sarah.w@infobip.com', company: 'Equity Bank Limited', role: 'User' },
        { name: 'Peter Omondi', email: 'peter.o@infobip.com', company: 'Kenya Commercial Bank', role: 'User' },
        { name: 'Mary Achieng', email: 'mary.a@infobip.com', company: 'Twiga Foods', role: 'Manager' },
        { name: 'David Kipchoge', email: 'david.k@infobip.com', company: 'M-KOPA Solar', role: 'Admin' },
        { name: 'Grace Muthoni', email: 'grace.m@infobip.com', company: 'Bamburi Cement', role: 'User' },
        { name: 'James Otieno', email: 'james.o@infobip.com', company: 'Naivas Supermarket', role: 'Manager' },
        { name: 'Ruth Nyambura', email: 'ruth.n@infobip.com', company: 'Jumia Kenya', role: 'User' },
        { name: 'Michael Odhiambo', email: 'michael.o@infobip.com', company: 'East African Breweries', role: 'Admin' },
        { name: 'Anne Wambui', email: 'anne.w@infobip.com', company: 'Britam Holdings', role: 'User' },
        { name: 'Tom Mwangi', email: 'tom.m@infobip.com', company: 'Safaricom PLC', role: 'Manager' },
        { name: 'Lucy Njeri', email: 'lucy.n@infobip.com', company: 'Equity Bank Limited', role: 'User' },
    ]

    const adminCount = users.filter(u => u.role === 'Admin').length
    const managerCount = users.filter(u => u.role === 'Manager').length
    const userCount = users.filter(u => u.role === 'User').length

    const [userGroups, setUserGroups] = useState([
        { id: 1, groupName: 'Admin', description: 'System administrators with full access', membersCount: adminCount, createdDate: '2024-01-15', createdBy: 'system' },
        { id: 2, groupName: 'Manager', description: 'Team managers with elevated permissions', membersCount: managerCount, createdDate: '2024-01-15', createdBy: 'system' },
        { id: 3, groupName: 'User', description: 'Standard users with basic access', membersCount: userCount, createdDate: '2024-01-15', createdBy: 'system' },
    ])

    const [search, setSearch] = useState('')

    const filteredGroups = userGroups.filter((group) =>
        group.groupName.toLowerCase().includes(search.toLowerCase()) ||
        group.description.toLowerCase().includes(search.toLowerCase())
    )

    const groupStyles: Record<string, string> = {
        'Admin': 'bg-purple-100 text-purple-700',
        'Manager': 'bg-blue-100 text-blue-700',
        'User': 'bg-gray-100 text-gray-700',
    }

    const handleEdit = (updatedRow: Record<string, any>, index: number) => {
        setUserGroups(prev => {
            const next = [...prev]
            next[index] = { ...next[index], ...updatedRow }
            // Optional: update membersCount if role changes (not implemented here)
            return next
        })
    }

    const handleDelete = (_row: Record<string, any>, index: number) => {
        setUserGroups(prev => prev.filter((_, i) => i !== index))
    }

    const columns = [
        { label: '#ID', key: 'id', noEdit: true },
        {
            label: 'Group Name',
            key: 'groupName',
            render: (value: string) => (
                <span className={`inline-flex items-center gap-2 px-3 py-1 text-xs md:text-sm font-semibold rounded-md ${groupStyles[value]}`}>
                    <UsersIcon size={14} />
                    {value}
                </span>
            )
        },
        { label: 'Description', key: 'description' },
        {
            label: 'Members Count',
            key: 'membersCount',
            centered: true,
            noEdit: true,           // ← usually not editable directly
            render: (value: number) => (
                <span className="font-semibold text-slate-900">{value}</span>
            )
        },
        { label: 'Created Date', key: 'createdDate', noEdit: true },
        { label: 'Created By', key: 'createdBy', noEdit: true },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

            {/* Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className='text-xl md:text-3xl font-semibold'>User Groups</h1>
                <Link href="/admin/user-groups/add">
                    <button className='px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                        CREATE GROUP
                    </button>
                </Link>
            </div>

            <p className="text-xs md:text-sm text-gray-600">User groups organized by role</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 md:p-4">
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="bg-purple-100 p-2 md:p-3 rounded-lg flex-shrink-0">
                            <UsersIcon className="text-purple-700" size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-purple-600 font-medium">Admins</p>
                            <p className="text-xl md:text-2xl font-bold text-purple-900">{adminCount}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4">
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="bg-blue-100 p-2 md:p-3 rounded-lg flex-shrink-0">
                            <UsersIcon className="text-blue-700" size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-blue-600 font-medium">Managers</p>
                            <p className="text-xl md:text-2xl font-bold text-blue-900">{managerCount}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4">
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="bg-gray-100 p-2 md:p-3 rounded-lg flex-shrink-0">
                            <UsersIcon className="text-gray-700" size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs text-gray-600 font-medium">Users</p>
                            <p className="text-xl md:text-2xl font-bold text-gray-900">{userCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search + Count */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2 md:pt-6">
                <div className="relative w-full sm:w-72 md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
                    <input
                        type="text"
                        placeholder="Search groups..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-full pl-9 pr-4 py-2 text-xs md:text-sm outline-none focus:border-gray-400 focus:bg-white/70 transition"
                    />
                </div>
                <p className="text-xs md:text-sm text-gray-500 shrink-0">
                    Showing {filteredGroups.length} of {userGroups.length}
                </p>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredGroups}
                gridTemplateColumns="0.4fr 1fr 1.8fr 0.8fr 0.9fr 0.9fr"
                onEdit={handleEdit}
                onDelete={handleDelete}
                deleteLabel={(row) => row.groupName}
                showPagination={false}
            />

        </main>
    )
}

export default UserGroups