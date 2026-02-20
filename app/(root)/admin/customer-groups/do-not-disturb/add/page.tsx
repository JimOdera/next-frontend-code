'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormTextarea from '@/components/forms/FormTextarea'
import FormButtons from '@/components/forms/FormButtons'

const AddToBlacklist = () => {
    const router = useRouter()

    const customerGroups = [
        'VIP Customers',
        'Inactive Users',
        'New Signups',
        'Premium Members',
        'Trial Users',
        'Enterprise Clients',
        'Newsletter Subscribers',
        'Frequent Buyers',
        'Dormant Accounts',
        'Mobile App Users',
    ]

    const [formData, setFormData] = useState({
        groupName: '',
        number: '',
        comment: '',
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleGroupChange = (value: string) => {
        setFormData({ ...formData, groupName: value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Add to blacklist:', formData)
        router.push('/admin/customer-groups/do-not-disturb')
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
                <h1 className='text-xl md:text-3xl font-semibold'>Add to Blacklist</h1>
            </div>

            <p className="text-gray-600">Add a contact to the do-not-disturb list</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row 1: Group Name & Phone Number */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormDropdown
                            label="Customer Group"
                            id="groupName"
                            value={formData.groupName}
                            options={customerGroups}
                            onChange={handleGroupChange}
                            required
                        />

                        <FormInput
                            label="Phone Number"
                            id="number"
                            name="number"
                            type="tel"
                            value={formData.number}
                            onChange={handleInputChange}
                            placeholder="+254 700 000000"
                            required
                        />
                    </div>

                    {/* Comment */}
                    <FormTextarea
                        label="Comment"
                        id="comment"
                        name="comment"
                        value={formData.comment}
                        onChange={handleTextareaChange}
                        placeholder="Enter reason for blacklisting (optional)"
                        rows={4}
                    />

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Add to Blacklist"
                    />

                </form>
            </div>

        </main>
    )
}

export default AddToBlacklist