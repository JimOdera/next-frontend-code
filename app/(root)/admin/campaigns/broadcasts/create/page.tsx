'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormTextarea from '@/components/forms/FormTextarea'
import FormCheckbox from '@/components/forms/FormCheckbox'
import FormButtons from '@/components/forms/FormButtons'

const CreateBroadcast = () => {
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

    const [formData, setFormData] = useState({
        campaignName: '',
        customerGroup: '',
        senderId: '',
        message: '',
        scheduleDate: '',
        scheduleTime: '',
        flashMessage: false,
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.checked })
    }

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCustomerGroupChange = (value: string) => {
        setFormData({ ...formData, customerGroup: value })
    }

    const handleSenderIdChange = (value: string) => {
        setFormData({ ...formData, senderId: value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Create broadcast:', formData)
        router.push('/admin/broadcasts')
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
                <h1 className='text-3xl font-semibold'>Create Broadcast</h1>
            </div>

            <p className="text-gray-600">Create a new SMS broadcast campaign</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Campaign Name */}
                    <FormInput
                        label="Campaign Name"
                        id="campaignName"
                        name="campaignName"
                        value={formData.campaignName}
                        onChange={handleInputChange}
                        placeholder="Enter campaign name"
                        required
                    />

                    {/* Row 1: Customer Group & Sender ID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormDropdown
                            label="Customer Group"
                            id="customerGroup"
                            value={formData.customerGroup}
                            options={customerGroups}
                            onChange={handleCustomerGroupChange}
                            required
                        />

                        <FormDropdown
                            label="Sender ID"
                            id="senderId"
                            value={formData.senderId}
                            options={senderIds}
                            onChange={handleSenderIdChange}
                            required
                        />
                    </div>

                    {/* Message */}
                    <FormTextarea
                        label="Message"
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleTextareaChange}
                        placeholder="Enter your message here..."
                        rows={6}
                        required
                    />

                    {/* Flash Message Checkbox */}
                    <FormCheckbox
                        label="Send as Flash Message/SMS"
                        id="flashMessage"
                        name="flashMessage"
                        checked={formData.flashMessage}
                        onChange={handleCheckboxChange}
                        description="Flash messages appear directly on the recipient's screen without being stored in the inbox."
                    />

                    {/* Row 2: Schedule Date & Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="scheduleDate" className="block text-sm font-medium mb-2">
                                Schedule Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                id="scheduleDate"
                                name="scheduleDate"
                                value={formData.scheduleDate}
                                onChange={handleInputChange}
                                required
                                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400 transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="scheduleTime" className="block text-sm font-medium mb-2">
                                Schedule Time <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="time"
                                id="scheduleTime"
                                name="scheduleTime"
                                value={formData.scheduleTime}
                                onChange={handleInputChange}
                                required
                                className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-gray-400 transition-colors"
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Create Broadcast"
                    />

                </form>
            </div>

        </main>
    )
}

export default CreateBroadcast