import React from 'react'
import { List, UserPlus, Upload } from 'lucide-react'
import Link from 'next/link'

const CustomerGroupsOverview = () => {
    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-6 md:space-y-8">

            {/* Header */}
            <div className="text-center space-y-3 md:space-y-4">
                <h1 className="text-2xl md:text-4xl font-semibold">User, welcome to Customer Groups</h1>
                <p className="text-xs md:text-sm text-gray-600 max-w-3xl mx-auto">
                    Customer Group is the customer data platform where you can collect all your customer knowledge in a single place and use it strategically for sending your message to the right audience.
                </p>
                <p className="text-xs md:text-sm text-gray-600 max-w-3xl mx-auto">
                    Start by adding a single profile or import customer data from anywhere. This is the first step to creating exciting campaigns that work across channels.
                </p>
            </div>

            {/* Cards Section */}
            <div className="bg-white rounded-lg p-4 md:p-8 mt-6 md:mt-12">
                <h2 className="text-lg md:text-2xl font-semibold mb-4 md:mb-6">Manage and add audience</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                    <Link href="/admin/customer-groups/customer-groups">
                        <div className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start gap-3 md:gap-4">
                                <div className="text-gray-700 flex-shrink-0">
                                    <List size={26} strokeWidth={1.5} className="md:hidden" />
                                    <List size={32} strokeWidth={1.5} className="hidden md:block" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm md:text-lg mb-0.5 md:mb-1">View Profiles</h3>
                                    <p className="text-xs md:text-sm text-gray-500">Explore your profile list</p>
                                </div>
                            </div>
                        </div>
                    </Link>

                    <Link href="/admin/customer-groups/customer-groups/create">
                        <div className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start gap-3 md:gap-4">
                                <div className="text-gray-700 flex-shrink-0">
                                    <UserPlus size={26} strokeWidth={1.5} className="md:hidden" />
                                    <UserPlus size={32} strokeWidth={1.5} className="hidden md:block" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm md:text-lg mb-0.5 md:mb-1">Create a Profile</h3>
                                    <p className="text-xs md:text-sm text-gray-500">Manually add a single profile to the profile list</p>
                                </div>
                            </div>
                        </div>
                    </Link>

                    <Link href="/admin/customer-groups/import">
                        <div className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-start gap-3 md:gap-4">
                                <div className="text-gray-700 flex-shrink-0">
                                    <Upload size={26} strokeWidth={1.5} className="md:hidden" />
                                    <Upload size={32} strokeWidth={1.5} className="hidden md:block" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-sm md:text-lg mb-0.5 md:mb-1">Upload profiles from file</h3>
                                    <p className="text-xs md:text-sm text-gray-500">Import contacts from a .csv, .xls, .xlsx, .txt or .zip file</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>

        </main>
    )
}

export default CustomerGroupsOverview