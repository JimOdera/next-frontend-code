"use client";

import { useState } from "react";
import { StepList } from "@/components/guide/shared/StepList";
import { InfoBanner } from "@/components/guide/shared/InfoBanner";
import { SectionLabel } from "@/components/guide/shared/SectionLabel";
import { CodeBlock } from "@/components/guide/shared/CodeBlock";
import { DataTable } from "@/components/guide/shared/DataTable";

const TEMPLATE_TYPES = [
    { type: "TEXT", icon: "💬", desc: "Plain text body with optional header, footer, and buttons." },
    { type: "IMAGE", icon: "🖼️", desc: "Image header with text body. Supports JPEG / PNG up to 5 MB." },
    { type: "DOCUMENT", icon: "📄", desc: "PDF or other document as header attachment." },
    { type: "VIDEO", icon: "🎬", desc: "MP4 video header. Max 16 MB." },
    { type: "LOCATION", icon: "📍", desc: "Displays a map pin with latitude/longitude coordinates." },
];

const TABS = [
    {
        id: "text",
        label: "Text",
        code: `curl -X POST \\
  https://{base_url}.api.infobip.com/whatsapp/1/message/template \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "messages": [{
      "from": "447700900000",
      "to": "447700900001",
      "messageId": "msg-unique-id-001",
      "content": {
        "templateName": "your_approved_template",
        "templateData": {
          "body": {
            "placeholders": ["John", "Order #1234"]
          }
        },
        "language": "en"
      }
    }]
  }'`,
    },
    {
        id: "image",
        label: "Image",
        code: `curl -X POST \\
  https://{base_url}.api.infobip.com/whatsapp/1/message/template \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "messages": [{
      "from": "447700900000",
      "to": "447700900001",
      "messageId": "msg-unique-id-002",
      "content": {
        "templateName": "promo_with_image",
        "templateData": {
          "header": {
            "type": "IMAGE",
            "mediaUrl": "https://yourbrand.com/banner.jpg"
          },
          "body": {
            "placeholders": ["Sarah", "20%"]
          }
        },
        "language": "en"
      }
    }]
  }'`,
    },
    {
        id: "buttons",
        label: "CTA Buttons",
        code: `curl -X POST \\
  https://{base_url}.api.infobip.com/whatsapp/1/message/template \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "messages": [{
      "from": "447700900000",
      "to": "447700900001",
      "messageId": "msg-unique-id-003",
      "content": {
        "templateName": "order_shipped_cta",
        "templateData": {
          "body": {
            "placeholders": ["Alex", "ORD-5678"]
          },
          "buttons": [
            { "type": "URL",         "parameter": "ORD-5678" },
            { "type": "QUICK_REPLY", "parameter": "track_order" }
          ]
        },
        "language": "en"
      }
    }]
  }'`,
    },
];

const RESPONSE = `// 200 OK
{
  "bulkId": "wb-2034072219640",
  "messages": [{
    "to": "447700900001",
    "messageCount": 1,
    "messageId": "msg-unique-id-001",
    "status": {
      "groupId": 1,
      "groupName": "PENDING",
      "id": 7,
      "name": "PENDING_ENROUTE",
      "description": "Message sent to next instance"
    }
  }]
}`;

export default function Step2() {
    const [activeType, setActiveType] = useState<string | null>(null);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                WhatsApp only allows outbound messages using Meta-approved templates. Free-form text
                is only possible inside a 24-hour customer service window after the user messages
                you first. All business-initiated sends must go through the template API below.
            </p>

            <InfoBanner variant="info">
                <strong>Template-only outbound:</strong> Every business-initiated message must reference
                an approved template. Store your <code className="bg-blue-100 px-1 rounded text-xs">templateName</code> exactly
                as registered with Meta — even capitalisation differences will fail.
            </InfoBanner>

            {/* Template header types */}
            <div>
                <SectionLabel>Template header types — click to learn more</SectionLabel>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {TEMPLATE_TYPES.map(({ type, icon, desc }) => (
                        <button
                            key={type}
                            onClick={() => setActiveType(activeType === type ? null : type)}
                            className={`text-left border rounded-lg p-3 space-y-1 transition
                                ${activeType === type
                                    ? "border-violet-300 bg-violet-50 shadow-sm"
                                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                                }`}
                        >
                            <p className="text-xl">{icon}</p>
                            <p className={`text-xs font-bold ${activeType === type ? "text-violet-700" : "text-gray-700"}`}>
                                {type}
                            </p>
                        </button>
                    ))}
                </div>
                {activeType && (
                    <div className="mt-2 border border-violet-100 bg-violet-50/60 rounded-lg px-4 py-2.5">
                        <p className="text-xs text-violet-800">
                            {TEMPLATE_TYPES.find((t) => t.type === activeType)?.desc}
                        </p>
                    </div>
                )}
            </div>

            {/* Steps */}
            <StepList
                variant="violet"
                items={[
                    { text: <>Make sure your template is already approved (covered in Step 3). You need its exact <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">templateName</code>.</> },
                    { text: <>Set <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">from</code> to your registered WhatsApp number — digits only, no <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">+</code> prefix.</> },
                    { text: <>Provide <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">placeholders</code> in the same order as the variables defined in your approved template.</> },
                    { text: <>Generate a unique <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">messageId</code> per message (e.g. UUID v4) and store it to match delivery reports.</> },
                ]}
            />

            {/* Tabbed code examples */}
            <div>
                <SectionLabel>Send a template message</SectionLabel>
                <CodeBlock tabs={TABS} />
            </div>

            {/* Response */}
            <div>
                <SectionLabel>Expected response (200 OK)</SectionLabel>
                <CodeBlock code={RESPONSE} />
            </div>

            {/* Key fields table */}
            <div>
                <SectionLabel>Key request body fields</SectionLabel>
                <DataTable
                    headers={["Field", "Required", "Description"]}
                    monoFirstCol
                    rows={[
                        ["from", "✅ Yes", "Your registered WhatsApp sender number — no + prefix"],
                        ["to", "✅ Yes", "Recipient number in full international format with +"],
                        ["messageId", "✅ Yes", "Your unique ID — store this to match delivery webhooks"],
                        ["templateName", "✅ Yes", "Exact name of the Meta-approved template"],
                        ["language", "✅ Yes", "BCP-47 language code, e.g. en, fr, pt_BR"],
                        ["body.placeholders", "Varies", "Ordered array of variable values matching your template"],
                        ["header.mediaUrl", "Varies", "Public URL — required for IMAGE / VIDEO / DOCUMENT headers"],
                        ["buttons[].parameter", "Varies", "Dynamic suffix for URL buttons, or payload for QUICK_REPLY"],
                    ]}
                />
            </div>

            <InfoBanner variant="tip">
                Send to your own number first. Once your template is approved, it takes only a few
                seconds to deliver — check your WhatsApp app to confirm the formatting looks right
                before going to real customers.
            </InfoBanner>
        </div>
    );
}
