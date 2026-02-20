'use client';

import React, { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormInput from '@/components/forms/FormInput'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

const AddCompany = () => {
    const router = useRouter()

    const entityTypes = [
        'Individual',
        'Private Limited',
        'Public Limited',
        'Partnership',
        'Corporation',
        'LLC',
        'Sole Proprietorship',
    ]

    const [formData, setFormData] = useState({
        companyName: '',
        location: '',
        billingAddress: '',
        email: '',
        poBox: '',
        telephone: '',
        entityType: 'Individual',
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleEntityTypeChange = (value: string) => {
        setFormData({ ...formData, entityType: value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('New company:', formData)
        router.push('/admin/companies')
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
                <h1 className='text-xl md:text-3xl font-semibold'>Add Company</h1>
            </div>

            <p className="text-gray-600">Fill in the details to add a new company</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row 1: Company Name & Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput
                            label="Company Name"
                            id="companyName"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleInputChange}
                            placeholder="Enter company name"
                            required
                        />

                        <FormInput
                            label="Location"
                            id="location"
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            placeholder="e.g., Nairobi, Kenya"
                            required
                        />
                    </div>

                    {/* Row 2: Billing Address & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput
                            label="Billing Address"
                            id="billingAddress"
                            name="billingAddress"
                            value={formData.billingAddress}
                            onChange={handleInputChange}
                            placeholder="Enter billing address"
                        />

                        <FormInput
                            label="Email"
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="company@example.com"
                            required
                        />
                    </div>

                    {/* Row 3: PO Box & Telephone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput
                            label="PO Box"
                            id="poBox"
                            name="poBox"
                            value={formData.poBox}
                            onChange={handleInputChange}
                            placeholder="P.O. Box 12345"
                        />

                        <FormInput
                            label="Telephone"
                            id="telephone"
                            name="telephone"
                            type="tel"
                            value={formData.telephone}
                            onChange={handleInputChange}
                            placeholder="+254 700 000000"
                            required
                        />
                    </div>

                    {/* Row 4: Entity Type (Half width) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormDropdown
                            label="Entity Type"
                            id="entityType"
                            value={formData.entityType}
                            options={entityTypes}
                            onChange={handleEntityTypeChange}
                            required
                        />
                    </div>

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Add Company"
                    />

                </form>
            </div>

        </main>
    )
}

export default AddCompany