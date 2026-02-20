"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const HANDLERS: Record<string, string> = {
    node: `// Express.js webhook handler
import express from "express";
const app = express();
app.use(express.json());

app.post("/sms/delivery", (req, res) => {
  const reports = req.body.results ?? [];

  for (const report of reports) {
    const { messageId, to, status, sentAt } = report;
    console.log(\`[\${status.name}] \${messageId} → \${to}\`);

    // Handle specific statuses
    if (status.name === "DELIVERED") {
      // Mark as delivered in your DB
    } else if (status.name === "UNDELIVERABLE") {
      // Flag number as invalid
    }
  }

  res.sendStatus(200); // Always respond 200
});

app.listen(3000);`,
    python: `# FastAPI webhook handler
from fastapi import FastAPI, Request

app = FastAPI()

@app.post("/sms/delivery")
async def sms_delivery(request: Request):
    body = await request.json()
    reports = body.get("results", [])

    for report in reports:
        message_id = report["messageId"]
        status = report["status"]["name"]
        to = report["to"]
        print(f"[{status}] {message_id} → {to}")

        if status == "DELIVERED":
            pass  # mark delivered in DB
        elif status == "UNDELIVERABLE":
            pass  # flag invalid number

    return {"status": "ok"}`,
};

const PAYLOAD = `{
  "results": [
    {
      "bulkId": "2034072219640523072",
      "messageId": "2250be2d4219-3af1-bb62-7ea9c4e2ed0d",
      "to": "+447700900000",
      "from": "InfoSMS",
      "sentAt": "2024-06-01T09:00:00.000+0000",
      "doneAt": "2024-06-01T09:00:01.123+0000",
      "smsCount": 1,
      "price": { "pricePerMessage": 0.01, "currency": "EUR" },
      "status": {
        "groupId": 3,
        "groupName": "DELIVERED",
        "id": 5,
        "name": "DELIVERED_TO_HANDSET",
        "description": "Message delivered to handset"
      },
      "error": { "groupId": 0, "groupName": "OK", "id": 0, "name": "NO_ERROR" }
    }
  ]
}`;

export default function Step3() {
    const [lang, setLang] = useState("node");
    const [copiedHandler, setCopiedHandler] = useState(false);
    const [copiedPayload, setCopiedPayload] = useState(false);

    const copyHandler = () => {
        navigator.clipboard.writeText(HANDLERS[lang]);
        setCopiedHandler(true);
        setTimeout(() => setCopiedHandler(false), 2000);
    };

    const copyPayload = () => {
        navigator.clipboard.writeText(PAYLOAD);
        setCopiedPayload(true);
        setTimeout(() => setCopiedPayload(false), 2000);
    };

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Infobip sends a <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">POST</code> request to
                your webhook URL whenever a message status changes. Set up an endpoint to track
                deliveries in real time.
            </p>

            {/* Register webhook steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Deploy a public <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">POST</code> endpoint (or use <a href="#" className="text-blue-600 underline">ngrok</a> for local testing).</> },
                    { step: 2, text: <>In the portal go to <strong>Settings → Push Notifications → Default SMS push</strong>.</> },
                    { step: 3, text: <>Paste your endpoint URL and click <strong>Save</strong>. Infobip will verify it with a test ping.</> },
                    { step: 4, text: <>Send a test SMS and watch your server logs — you should see the delivery report arrive within seconds.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Handler code */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="flex items-center justify-between bg-gray-900 px-3 pt-2">
                    <div className="flex gap-1">
                        {[{ id: "node", label: "Node.js" }, { id: "python", label: "Python" }].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setLang(tab.id)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-t transition
                                    ${lang === tab.id ? "bg-gray-700 text-white" : "text-gray-400 hover:text-gray-200"}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={copyHandler}
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-200 pb-2 transition"
                    >
                        {copiedHandler ? <><Check size={11} className="text-green-400" /> Copied</> : <><Copy size={11} /> Copy</>}
                    </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 text-xs p-4 overflow-x-auto leading-relaxed max-h-64 overflow-y-auto">
                    <code>{HANDLERS[lang]}</code>
                </pre>
            </div>

            {/* Payload */}
            <div>
                <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Example delivery report payload</p>
                    <button
                        onClick={copyPayload}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded px-2 py-1 transition"
                    >
                        {copiedPayload ? <><Check size={11} className="text-green-500" /> Copied</> : <><Copy size={11} /> Copy</>}
                    </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 text-xs rounded-lg p-4 overflow-x-auto leading-relaxed max-h-48 overflow-y-auto">
                    <code>{PAYLOAD}</code>
                </pre>
            </div>

            {/* Key fields */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Key payload fields</p>
                </div>
                <table className="w-full text-xs">
                    <tbody className="divide-y divide-gray-100">
                        {[
                            { field: "messageId", desc: "Unique message ID — use to match against your records" },
                            { field: "status.name", desc: "Final delivery status (DELIVERED, UNDELIVERABLE, etc.)" },
                            { field: "doneAt", desc: "Timestamp when the final status was reached" },
                            { field: "error.name", desc: "Error code if delivery failed (NO_ERROR when delivered)" },
                        ].map(({ field, desc }) => (
                            <tr key={field} className="hover:bg-gray-50">
                                <td className="px-4 py-2.5 font-mono text-violet-700 whitespace-nowrap">{field}</td>
                                <td className="px-4 py-2.5 text-gray-600">{desc}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
