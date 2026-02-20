'use client';

import React, { useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

const AddSenderId = () => {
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
        'Co-operative Bank of Kenya',
        'Kenya Airways',
        'Tuskys Supermarket',
        'Uchumi Supermarkets',
        'Cellulant Corporation',
    ]

    const [formData, setFormData] = useState({
        senderId: '',
        company: '',
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleCompanyChange = (value: string) => {
        setFormData({ ...formData, company: value })
    }

    const generateSenderId = () => {
        // Generate random 6-digit number
        const randomNum = Math.floor(100000 + Math.random() * 900000)
        setFormData({ ...formData, senderId: `SID${randomNum}` })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('New sender ID:', formData)
        router.push('/admin/sender-ids')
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
                <h1 className='text-xl md:text-3xl font-semibold'>Create Sender ID</h1>
            </div>

            <p className="text-gray-600">Generate a new sender ID for a company</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Sender ID with Generate Button */}
                    <div>
                        <label htmlFor="senderId" className="block text-sm font-medium mb-2">
                            Sender ID <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="senderId"
                                name="senderId"
                                value={formData.senderId}
                                onChange={handleInputChange}
                                required
                                placeholder="Click generate to create Sender ID"
                                className="w-full border border-gray-300 rounded-md px-4 py-2.5 pr-12 text-sm focus:outline-none focus:border-gray-400 transition-colors"
                            />
                            <button
                                type="button"
                                onClick={generateSenderId}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-slate-700 transition-colors"
                                title="Generate Sender ID"
                            >
                                <RefreshCw size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Company Dropdown */}
                    <FormDropdown
                        label="Company"
                        id="company"
                        value={formData.company}
                        options={companies}
                        onChange={handleCompanyChange}
                        required
                    />

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Create Sender ID"
                    />

                </form>
            </div>

        </main>
    )
}

export default AddSenderId