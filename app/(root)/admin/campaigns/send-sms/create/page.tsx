'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormTextarea from '@/components/forms/FormTextarea'
import FormCheckbox from '@/components/forms/FormCheckbox'
import FormButtons from '@/components/forms/FormButtons'

const SendSingleSMS = () => {
    const router = useRouter()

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
        contact: '',
        senderId: '',
        message: '',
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

    const handleSenderIdChange = (value: string) => {
        setFormData({ ...formData, senderId: value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Send SMS:', formData)
        router.push('/admin/broadcasts/send-sms')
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
                <h1 className='text-3xl font-semibold'>Send Single SMS</h1>
            </div>

            <p className="text-gray-600">Send an SMS to a single contact</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row 1: Contact & Sender ID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput
                            label="Contact Number"
                            id="contact"
                            name="contact"
                            type="tel"
                            value={formData.contact}
                            onChange={handleInputChange}
                            placeholder="+254 700 000000"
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

                    {/* Character Count */}
                    <div className="text-sm text-gray-500">
                        {formData.message.length} / 160 characters
                    </div>

                    {/* Flash Message Checkbox */}
                    <FormCheckbox
                        label="Send as Flash Message/SMS"
                        id="flashMessage"
                        name="flashMessage"
                        checked={formData.flashMessage}
                        onChange={handleCheckboxChange}
                        description="Flash messages appear directly on the recipient's screen without being stored in the inbox."
                    />

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Send SMS"
                    />

                </form>
            </div>

        </main>
    )
}

export default SendSingleSMS