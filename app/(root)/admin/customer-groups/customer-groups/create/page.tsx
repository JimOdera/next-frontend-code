'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

const CreateCustomerGroup = () => {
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

    const [formData, setFormData] = useState({
        company: '',
        groupName: '',
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCompanyChange = (value: string) => {
        setFormData({ ...formData, company: value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('New customer group:', formData)
        router.push('/admin/customer-groups/customer-groups')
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
                <h1 className='text-xl md:text-3xl font-semibold'>Create Customer Group</h1>
            </div>

            <p className="text-gray-600">Create a new customer group for targeted campaigns</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row: Company & Group Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormDropdown
                            label="Company"
                            id="company"
                            value={formData.company}
                            options={companies}
                            onChange={handleCompanyChange}
                            required
                        />

                        <FormInput
                            label="Customer Group Name"
                            id="groupName"
                            name="groupName"
                            value={formData.groupName}
                            onChange={handleInputChange}
                            placeholder="Enter group name"
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Create Group"
                    />

                </form>
            </div>

        </main>
    )
}

export default CreateCustomerGroup