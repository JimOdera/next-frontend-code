"use client";

import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { saveAs } from "file-saver";
import { jsPDF } from "jspdf";
import { ChevronDown, Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Transition } from "framer-motion";

const dropdownVariants = {
    initial: { opacity: 0, scale: 0.95, y: -6 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -6 },
};

const dropdownTransition: Transition = { duration: 0.15, ease: "easeOut" };

const SMSDeliveryStatus: React.FC = () => {
    const [selectedWeek, setSelectedWeek] = useState("Week 1");
    const [isOpen, setIsOpen] = useState(false);
    const [isDownloadOpen, setIsDownloadOpen] = useState(false);

    const weeklyData: Record<string, number[]> = {
        "Week 1": [120, 150, 180, 200, 170, 190, 250],
        "Week 2": [100, 130, 160, 180, 140, 170, 220],
        "Week 3": [90, 110, 150, 170, 130, 160, 210],
    };

    const downloadCSV = () => {
        const headers = "Day,Messages Sent\n";
        const rows = weeklyData[selectedWeek]
            .map((count, i) => `${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]},${count}`)
            .join("\n");
        const blob = new Blob([headers + rows], { type: "text/csv" });
        saveAs(blob, `message_volume_${selectedWeek}.csv`);
        setIsOpen(false);
    };

    const downloadPDF = () => {
        const doc = new jsPDF();
        doc.text(`Message Volume Report (${selectedWeek})`, 10, 10);
        weeklyData[selectedWeek].forEach((count, i) => {
            doc.text(`${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}: ${count}`, 10, 20 + i * 10);
        });
        doc.save(`message_volume_${selectedWeek}.pdf`);
        setIsOpen(false);
    };

    const chartOptions: ApexCharts.ApexOptions = {
        chart: { type: "line", height: 350, toolbar: { show: false } },
        stroke: { width: 1, curve: "smooth" },
        markers: { size: 3 },
        colors: ["#9CA3AF"],
        xaxis: {
            categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            labels: { style: { colors: "#9CA3AF" } },
        },
        yaxis: {
            title: { text: "Messages Sent", style: { color: "#9CA3AF" } },
        },
        tooltip: { theme: "dark" },
        legend: { position: "top" },
    };

    const series = [{ name: "Messages Sent", data: weeklyData[selectedWeek] }];

    const handleSelect = (week: string) => {
        setSelectedWeek(week);
        setIsDownloadOpen(false);
    };

    return (
        <div className="bg-white p-2 md:p-4 rounded-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg text-gray-700">Message Volume Trend (Per Day)</h2>
                <div className="flex items-center gap-2">

                    {/* Week Selector */}
                    <div className="relative w-28">
                        <div
                            onClick={() => setIsDownloadOpen(!isDownloadOpen)}
                            className="flex justify-between items-center border border-gray-300 px-2 py-1 bg-white rounded-lg text-gray-700 cursor-pointer"
                        >
                            <span>{selectedWeek || "Select Week"}</span>
                            <motion.div
                                animate={{ rotate: isDownloadOpen ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ChevronDown size={16} />
                            </motion.div>
                        </div>

                        <AnimatePresence>
                            {isDownloadOpen && (
                                <motion.div
                                    variants={dropdownVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={dropdownTransition}
                                    className="absolute left-0 w-full mt-2 bg-white border border-gray-200 rounded-lg z-10 overflow-hidden origin-top-left"
                                >
                                    {Object.keys(weeklyData).map((week) => (
                                        <div
                                            key={week}
                                            onClick={() => handleSelect(week)}
                                            className={`px-4 py-2 text-gray-800 hover:bg-gray-100 cursor-pointer transition duration-150
                                            ${selectedWeek === week ? "bg-gray-50 font-medium" : ""}`}
                                        >
                                            {week}
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Download Button */}
                    <div className="relative">
                        <span
                            className="p-2 border border-gray-300 cursor-pointer flex items-center justify-center rounded-lg hover:bg-gray-50 transition"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <Download size={15} />
                        </span>

                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    variants={dropdownVariants}
                                    initial="initial"
                                    animate="animate"
                                    exit="exit"
                                    transition={dropdownTransition}
                                    className="absolute right-0 mt-2 w-16 bg-white border border-gray-200 shadow-md z-10 overflow-hidden origin-top-right"
                                >
                                    <button
                                        onClick={downloadCSV}
                                        className="block w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        CSV
                                    </button>
                                    <button
                                        onClick={downloadPDF}
                                        className="block w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                    >
                                        PDF
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <ReactApexChart options={chartOptions} series={series} type="line" height={350} />
        </div>
    );
};

export default SMSDeliveryStatus;