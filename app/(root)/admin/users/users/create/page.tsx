'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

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
                        <FormInput
                            label="Password"
                            id="password"
                            name="password"
                            type="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Enter password"
                            required
                        />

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