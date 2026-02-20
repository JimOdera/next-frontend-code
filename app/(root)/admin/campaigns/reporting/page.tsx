'use client';

import { CheckCircle, Clock, XCircle, Download, ChevronDown } from 'lucide-react';
import React, { useState, Suspense } from 'react'
import DataTable from '@/components/DataTable';
import SummaryCard from '@/components/SummaryCard';
import dynamic from "next/dynamic";
import jsPDF from 'jspdf';

import { AnimatePresence, motion } from 'framer-motion';

const SMSDeliveryStatus = dynamic(() => import("@/components/charts/SMSDeliveryStatus"), { ssr: false });
const MessageVolumeTrend = dynamic(() => import("@/components/charts/MessageVolumeTrend"), { ssr: false });

const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

const ReportingPage = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const campaignStatusStyles: Record<string, string> = {
        Active: 'bg-emerald-100 text-emerald-700',
        Scheduled: 'bg-blue-100 text-blue-600',
        Completed: 'bg-gray-100 text-gray-600',
    };

    const campaignStatusIcons: Record<string, React.ReactNode> = {
        Active: <CheckCircle size={13} />,
        Scheduled: <Clock size={13} />,
        Completed: <CheckCircle size={13} />,
    };

    const apiStatusStyles: Record<string, string> = {
        Approved: 'bg-emerald-100 text-emerald-700',
        Pending: 'bg-yellow-100 text-yellow-600',
        Denied: 'bg-red-100 text-red-600',
    };

    const broadcastLogs = [
        { name: 'Summer Sale Blast', status: 'Active', groupName: 'VIP Customers', groupSize: 12400, senderID: 'NANO-001', dateSent: '2026-02-10', time: '09:00' },
        { name: 'Re-engagement Push', status: 'Scheduled', groupName: 'Inactive Users', groupSize: 8750, senderID: 'NANO-002', dateSent: '2026-02-20', time: '14:00' },
        { name: 'Product Launch', status: 'Completed', groupName: 'All Subscribers', groupSize: 50000, senderID: 'NANO-001', dateSent: '2026-01-15', time: '08:00' },
        { name: 'Flash Promo', status: 'Active', groupName: 'New Signups', groupSize: 3200, senderID: 'NANO-003', dateSent: '2026-02-17', time: '10:00' },
    ];

    const apiRequests = [
        { requestId: 'REQ-00421', requestedBy: 'james@company.com', timestamp: '2026-02-17 08:32', status: 'Approved', apiKey: '****412b' },
        { requestId: 'REQ-00422', requestedBy: 'sara@company.com', timestamp: '2026-02-17 09:15', status: 'Pending', apiKey: '****b9ef' },
        { requestId: 'REQ-00423', requestedBy: 'mike@company.com', timestamp: '2026-02-17 10:44', status: 'Denied', apiKey: '****35cd' },
        { requestId: 'REQ-00424', requestedBy: 'anna@company.com', timestamp: '2026-02-17 11:02', status: 'Approved', apiKey: '****7a1f' },
    ];

    const downloadCSV = () => {
        const broadcastData = broadcastLogs.map(log => ({
            "Name": log.name,
            "Status": log.status,
            "Customer Group Name": log.groupName,
            "Customer Group Size": formatNumber(log.groupSize),
            "Sender ID": log.senderID,
            "Date Sent": log.dateSent,
            "Time": log.time,
        }));

        const apiData = apiRequests.map(request => ({
            "Request ID": request.requestId,
            "Requested By": request.requestedBy,
            "Timestamp": request.timestamp,
            "Status": request.status,
            "API Key": request.apiKey,
        }));

        const csvRows = [
            ["Broadcast Logs"],
            ["Name", "Status", "Customer Group Name", "Customer Group Size", "Sender ID", "Date Sent", "Time"],
            ...broadcastData.map(row => Object.values(row)),
            [],
            ["API Transaction Logs"],
            ["Request ID", "Requested By", "Timestamp", "Status", "API Key"],
            ...apiData.map(row => Object.values(row)),
        ];

        const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "report.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setDropdownOpen(false);
    };

    const downloadPDF = () => {
        const doc = new jsPDF();
        let y = 10;

        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("Broadcast Logs", 10, y);
        y += 8;

        doc.setFontSize(10);
        broadcastLogs.forEach((log, i) => {
            if (y > 270) { doc.addPage(); y = 10; }
            doc.setFont("helvetica", "bold");
            doc.text(`${i + 1}. ${log.name}`, 10, y); y += 5;
            doc.setFont("helvetica", "normal");
            doc.text(`   Status: ${log.status}`, 10, y); y += 5;
            doc.text(`   Customer Group: ${log.groupName} (${formatNumber(log.groupSize)})`, 10, y); y += 5;
            doc.text(`   Sender ID: ${log.senderID}`, 10, y); y += 5;
            doc.text(`   Date Sent: ${log.dateSent} at ${log.time}`, 10, y); y += 8;
        });

        y += 5;
        if (y > 260) { doc.addPage(); y = 10; }
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("API Transaction Logs", 10, y);
        y += 8;

        doc.setFontSize(10);
        apiRequests.forEach((request, i) => {
            if (y > 270) { doc.addPage(); y = 10; }
            doc.setFont("helvetica", "bold");
            doc.text(`${i + 1}. ${request.requestId}`, 10, y); y += 5;
            doc.setFont("helvetica", "normal");
            doc.text(`   Requested By: ${request.requestedBy}`, 10, y); y += 5;
            doc.text(`   Timestamp: ${request.timestamp}`, 10, y); y += 5;
            doc.text(`   Status: ${request.status}`, 10, y); y += 5;
            doc.text(`   API Key: ${request.apiKey}`, 10, y); y += 8;
        });

        doc.save("report.pdf");
        setDropdownOpen(false);
    };

    const broadcastColumns = [
        { label: 'Name', key: 'name' },
        {
            label: 'Status', key: 'status',
            render: (value: string) => (
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md ${campaignStatusStyles[value]}`}>
                    {campaignStatusIcons[value]}
                    {value}
                </span>
            ),
        },
        { label: 'Customer Group Name', key: 'groupName' },
        { label: 'Customer Group Size', key: 'groupSize', render: (value: number) => formatNumber(value) },
        { label: 'Sender ID', key: 'senderID' },
        { label: 'Date Sent', key: 'dateSent' },
        { label: 'Time', key: 'time', centered: true },
    ];

    const apiRequestColumns = [
        { label: 'Request ID', key: 'requestId' },
        { label: 'Requested By', key: 'requestedBy' },
        { label: 'Timestamp', key: 'timestamp' },
        {
            label: 'Status', key: 'status',
            render: (value: string) => (
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md ${apiStatusStyles[value]}`}>
                    {value === 'Approved' && <CheckCircle size={13} />}
                    {value === 'Pending' && <Clock size={13} />}
                    {value === 'Denied' && <XCircle size={13} />}
                    {value}
                </span>
            ),
        },
        { label: 'API Key', key: 'apiKey' },
    ];

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-6 md:space-y-10">

            {/* Header */}
            <div className='flex items-center justify-between gap-4'>
                <h1 className='text-xl md:text-3xl font-semibold'>Reporting</h1>

                <div className="relative">
                    <button
                        className="flex items-center gap-1.5 md:gap-2 px-3 py-2 md:px-4 md:py-2 bg-white text-slate-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                        <Download size={15} />
                        <span className="text-xs md:text-sm font-medium">EXPORT</span>
                        <motion.div
                            animate={{ rotate: dropdownOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown size={15} />
                        </motion.div>
                    </button>

                    <AnimatePresence>
                        {dropdownOpen && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: -6 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: -6 }}
                                transition={{ duration: 0.15, ease: "easeOut" }}
                                className="w-full absolute right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-md z-10 overflow-hidden origin-top-right"
                            >
                                <ul className="text-slate-900">
                                    <li className="w-full px-4 py-2 text-xs md:text-sm hover:bg-gray-50 cursor-pointer" onClick={downloadCSV}>
                                        CSV
                                    </li>
                                    <li className="w-full px-4 py-2 text-xs md:text-sm hover:bg-gray-50 cursor-pointer" onClick={downloadPDF}>
                                        PDF
                                    </li>
                                </ul>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Stats */}
            <div>
                <p className="text-sm md:text-lg mb-4 md:mb-6">Here's an overview of the Analysis</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                    <SummaryCard title="Messages Sent" value={21612} percentageChange={19} previousValue={18086} />
                    <SummaryCard title="Messages Failed" value={14486} percentageChange={19} previousValue={17100} />
                    <SummaryCard title="Total API Requests" value={120} percentageChange={19} previousValue={1786} />
                </div>
            </div>

            <div className="mt-4 md:mt-6">
                <MessageVolumeTrend />
            </div>

            <div>
                <Suspense fallback={<div className="text-center text-sm text-gray-500">Loading Charts...</div>}>
                    <SMSDeliveryStatus />
                </Suspense>
            </div>

            {/* Broadcast Logs */}
            <div className='space-y-3 md:space-y-4 bg-white p-4 md:p-6 rounded-lg border border-gray-200'>
                <div>
                    <h2 className='text-base md:text-xl font-semibold'>Broadcast Logs</h2>
                    <p className='text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1'>A history of all sent and scheduled broadcast messages.</p>
                </div>
                <DataTable
                    columns={broadcastColumns}
                    data={broadcastLogs}
                    gridTemplateColumns="1.2fr 0.8fr 1fr 0.8fr 0.7fr 0.8fr 0.5fr"
                    showPagination={false}
                />
            </div>

            {/* API Transaction Logs */}
            <div className='space-y-3 md:space-y-4 bg-white p-4 md:p-6 rounded-lg border border-gray-200'>
                <div>
                    <h2 className='text-base md:text-xl font-semibold'>API Transaction Logs</h2>
                    <p className='text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1'>Latest inbound requests made against your API keys.</p>
                </div>
                <DataTable
                    columns={apiRequestColumns}
                    data={apiRequests}
                    gridTemplateColumns="0.8fr 1.2fr 1fr 0.8fr 0.6fr"
                    showPagination={false}
                />
            </div>

        </main>
    );
};

export default ReportingPage;