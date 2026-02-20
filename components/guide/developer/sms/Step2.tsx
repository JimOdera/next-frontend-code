"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

const SNIPPETS: Record<string, string> = {
    curl: `curl -X POST \\
  https://{base_url}.api.infobip.com/sms/2/text/advanced \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "messages": [{
      "from": "InfoSMS",
      "destinations": [{ "to": "+447700900000" }],
      "text": "Hello from Infobip!"
    }]
  }'`,
    node: `import Infobip, { AuthType } from "@infobip-api/sdk";

const client = new Infobip({
  baseUrl: process.env.INFOBIP_BASE_URL,
  apiKey: process.env.INFOBIP_API_KEY,
  authType: AuthType.ApiKey,
});

const response = await client.channels.sms.send({
  messages: [{
    from: "InfoSMS",
    destinations: [{ to: "+447700900000" }],
    text: "Hello from Infobip!",
  }],
});

console.log(response.data);`,
    python: `from infobip_channels.sms.channel import SMSChannel

channel = SMSChannel.from_env()

response = channel.send_sms_message({
    "messages": [{
        "from": "InfoSMS",
        "destinations": [{"to": "+447700900000"}],
        "text": "Hello from Infobip!"
    }]
})

print(response.json())`,
    php: `<?php
use Infobip\\ObjectSerializer;
use Infobip\\Api\\SmsApi;
use Infobip\\Model\\SmsAdvancedTextualRequest;
use Infobip\\Model\\SmsDestination;
use Infobip\\Model\\SmsTextualMessage;

$config = new \\Infobip\\Configuration(
    host: getenv('INFOBIP_BASE_URL'),
    apiKey: getenv('INFOBIP_API_KEY')
);

$api = new SmsApi(config: $config);
$msg = (new SmsTextualMessage())
    ->setFrom('InfoSMS')
    ->setDestinations([new SmsDestination(to: '+447700900000')])
    ->setText('Hello from Infobip!');

$response = $api->sendSmsMessage(
    new SmsAdvancedTextualRequest(messages: [$msg])
);`,
};

const TABS = [
    { id: "curl", label: "cURL" },
    { id: "node", label: "Node.js" },
    { id: "python", label: "Python" },
    { id: "php", label: "PHP" },
];

export default function Step2() {
    const [activeTab, setActiveTab] = useState("curl");
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard.writeText(SNIPPETS[activeTab]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Make your first API call to send an SMS. Pick your language below — all examples send
                the same request using your API key and base URL.
            </p>

            {/* Code block with tabs */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Tab bar */}
                <div className="flex items-center justify-between bg-gray-900 px-3 pt-2">
                    <div className="flex gap-1">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-3 py-1.5 text-xs font-medium rounded-t transition
                                    ${activeTab === tab.id
                                        ? "bg-gray-700 text-white"
                                        : "text-gray-400 hover:text-gray-200"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={copy}
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-200 pb-2 transition"
                    >
                        {copied ? <><Check size={11} className="text-green-400" /> Copied</> : <><Copy size={11} /> Copy</>}
                    </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 text-xs p-4 overflow-x-auto leading-relaxed max-h-64 overflow-y-auto">
                    <code>{SNIPPETS[activeTab]}</code>
                </pre>
            </div>

            {/* Expected response */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Expected response (200 OK)</p>
                <pre className="bg-gray-900 text-gray-100 text-xs rounded-lg p-4 overflow-x-auto leading-relaxed">
                    {`{
  "bulkId": "2034072219640523072",
  "messages": [{
    "messageId": "2250be2d4219-3af1-bb62-7ea9c4e2ed0d",
    "status": {
      "groupId": 1,
      "groupName": "PENDING",
      "id": 26,
      "name": "MESSAGE_ACCEPTED",
      "description": "Message accepted"
    },
    "to": "+447700900000"
  }]
}`}
                </pre>
            </div>

            <div className="flex gap-3 bg-violet-50 border border-violet-100 rounded-lg px-4 py-3">
                <span className="text-base shrink-0">💡</span>
                <p className="text-sm text-violet-800">
                    A <code className="bg-violet-100 px-1 rounded text-xs">MESSAGE_ACCEPTED</code> status means Infobip received your message —
                    final delivery status comes via webhook or message logs.
                </p>
            </div>
        </div>
    );
}
