"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts"; // Import ApexOptions

// Dynamically import ApexCharts with SSR disabled
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Dashboard = () => {
    // Line Chart Config (Explicit Type)
    const lineChartOptions: ApexOptions = {
        chart: { type: "line", toolbar: { show: false } },
        xaxis: { categories: ["Jan 12", "Jan 13", "Jan 14", "Jan 15", "Jan 16", "Jan 17", "Jan 18"] },
        stroke: { curve: "smooth", width: 1.5 },
        markers: { size: 2, colors: ["#6A0DAD"] },
        tooltip: { theme: "dark" },
        colors: ["#6A0DAD"],
        fill: {
            type: "gradient",
            gradient: { shadeIntensity: 1, opacityFrom: 0.9, opacityTo: 0.5, stops: [0, 100] },
        },
    };

    const lineChartSeries = [{ name: "Subscribers", data: [4, 6, 8, 14, 6, 12, 10] }];

    // Donut Chart Config (Updated for API Usage)
    const donutChartOptions: ApexOptions = {
        chart: { type: "donut" },
        labels: ["Successful Requests", "Failed Requests"], // Custom labels
        colors: ["#4B0082", "#8A2BE2"], // Purple shades
        legend: { show: false }, // Hide default legend
        dataLabels: {
            enabled: true, // Show data labels
            formatter: (val: number) => `${val}%`, // Custom formatter for data labels
            style: {
                fontSize: '14px',
                fontWeight: 'bold',
                colors: ['#fff'],
            },
        },
        tooltip: {
            y: {
                formatter: (val: number) => `${val} requests`, // Custom tooltip format
            },
        },
    };

    const donutChartSeries = [1200, 300]; // Example data: 1200 successful, 300 failed
    const donutLabels = ["Successful Requests", "Failed Requests"];
    const donutColors = ["#4B0082", "#8A2BE2"];

    return (
        <div className="flex flex-col md:flex-row md:gap-2 lg:gap-3">
            {/* Line Chart - Takes full width on smaller screens and 75% on medium and larger screens */}
            <div className="bg-white p-4 shadow-sm w-full lg:w-1/2 xl:w-3/4 rounded-lg">
                <h3 className="text-lg">Campaign Trends</h3>
                <p className="text-gray-500 text-xs">Shows all Campaign Trends</p>
                <Chart options={lineChartOptions} series={lineChartSeries} type="line" height={250} />
            </div>

            {/* Donut Chart - Takes full width on smaller screens and 25% on medium and larger screens */}
            <div className="bg-white p-4 shadow-sm w-full lg:w-1/2 xl:w-1/4 rounded-lg">
                <h3 className="text-lg">API Usage</h3>
                <p className="text-gray-500 text-xs">Monthly API Request Breakdown</p>
                <Chart options={donutChartOptions} series={donutChartSeries} type="donut" height={250} />

                {/* Custom Legend */}
                <div className="mt-4 flex flex-col items-start gap-1">
                    {donutLabels.map((label, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: donutColors[index] }}
                            ></span>
                            <span className="text-sm text-gray-700">{`${label}: ${donutChartSeries[index]}`}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;