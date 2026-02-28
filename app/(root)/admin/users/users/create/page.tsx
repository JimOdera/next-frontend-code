'use client';

import React, { useState } from 'react'
import { ArrowLeft, RefreshCcw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

const generateSecurePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lowercase = 'abcdefghijklmnopqrstuvwxyz'
    const numbers = '0123456789'
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?'
    const all = uppercase + lowercase + numbers + symbols

    const password = [
        uppercase[Math.floor(Math.random() * uppercase.length)],
        lowercase[Math.floor(Math.random() * lowercase.length)],
        numbers[Math.floor(Math.random() * numbers.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        ...Array.from({ length: 16 }, () => all[Math.floor(Math.random() * all.length)])
    ]

    return password.sort(() => Math.random() - 0.5).join('')
}

const AddUser = () => {
    const router = useRouter()

    const companies = [
        'Safaricom PLC',
        'Equity Bank Limited',
        'Kenya Commercial Bank',
        'Twiga Foods',
        'M-KOPA Solar',
        'Bamburi Cement',
        'Naivas Supermarket',
        'Jumia Kenya',
        'East African Breweries',
        'Britam Holdings',
    ]

    const senderIds = [
        'SID641912',
        'SID752348',
        'SID893421',
        'SID124567',
        'SID456789',
        'SID789123',
        'SID321654',
        'SID987321',
        'SID654987',
        'SID147258',
    ]

    const roles = ['Admin', 'Manager', 'User']

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        company: '',
        allowedSenderIds: '',
        role: '',
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCompanyChange = (value: string) => {
        setFormData({ ...formData, company: value })
    }

    const handleSenderIdsChange = (value: string) => {
        setFormData({ ...formData, allowedSenderIds: value })
    }

    const handleRoleChange = (value: string) => {
        setFormData({ ...formData, role: value })
    }

    const handleGeneratePassword = () => {
        setFormData({ ...formData, password: generateSecurePassword() })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('New user:', formData)
        router.push('/admin/users')
    }

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-6">

            {/* Header */}
            <div className='flex items-center gap-4'>
                <button
                    onClick={() => router.back()}
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>
                <h1 className='text-3xl font-semibold'>Add User</h1>
            </div>

            <p className="text-gray-600">Create a new user account</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row 1: Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput
                            label="Name"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter full name"
                            required
                        />

                        <FormInput
                            label="Email"
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="user@example.com"
                            required
                        />
                    </div>

                    {/* Row 2: Password & Company */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* Password field with generate button */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-2">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    placeholder="Enter or generate password"
                                    required
                                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-10 text-sm focus:outline-none focus:border-gray-400 transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={handleGeneratePassword}
                                    title="Generate secure password"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
                                >
                                    <RefreshCcw size={16} />
                                </button>
                            </div>
                        </div>

                        <FormDropdown
                            label="Company"
                            id="company"
                            value={formData.company}
                            options={companies}
                            onChange={handleCompanyChange}
                            required
                        />
                    </div>

                    {/* Row 3: Allowed Sender IDs & Role */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormDropdown
                            label="Allowed Sender IDs"
                            id="allowedSenderIds"
                            value={formData.allowedSenderIds}
                            options={senderIds}
                            onChange={handleSenderIdsChange}
                            required
                        />

                        <FormDropdown
                            label="Role"
                            id="role"
                            value={formData.role}
                            options={roles}
                            onChange={handleRoleChange}
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Add User"
                    />

                </form>
            </div>

        </main>
    )
}

export default AddUser