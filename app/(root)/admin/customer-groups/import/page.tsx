'use client';

import React, { useState } from 'react'
import { ArrowLeft, Upload } from 'lucide-react'
import { useRouter } from 'next/navigation'
import FormDropdown from '@/components/forms/FormDropdown'
import FormButtons from '@/components/forms/FormButtons'

const ImportCustomerGroup = () => {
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

    const [selectedGroup, setSelectedGroup] = useState('')
    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Import to group:', selectedGroup, 'File:', selectedFile?.name)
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
                <h1 className='text-xl md:text-3xl font-semibold'>Import Customer Data</h1>
            </div>

            <p className="text-gray-600">Upload contacts from a file to an existing customer group</p>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Customer Group Dropdown */}
                    <FormDropdown
                        label="Select Customer Group"
                        id="customerGroup"
                        value={selectedGroup}
                        options={customerGroups}
                        onChange={setSelectedGroup}
                        required
                    />

                    {/* File Upload */}
                    <div>
                        <label htmlFor="fileUpload" className="block text-sm font-medium mb-2">
                            Upload File <span className="text-red-500">*</span>
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                            <input
                                type="file"
                                id="fileUpload"
                                accept=".csv,.xls,.xlsx,.txt,.zip"
                                onChange={handleFileChange}
                                required
                                className="hidden"
                            />
                            <label htmlFor="fileUpload" className="cursor-pointer">
                                <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                                <p className="text-sm font-medium text-gray-700 mb-1">
                                    {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Supported formats: .csv, .xls, .xlsx, .txt, .zip
                                </p>
                            </label>
                        </div>
                    </div>

                    {/* Buttons */}
                    <FormButtons
                        onCancel={() => router.back()}
                        submitText="Import Contacts"
                    />

                </form>
            </div>

        </main>
    )
}

export default ImportCustomerGroup