"use client";

import { useState } from "react";
import { StepList } from "@/components/guide/shared/StepList";
import { InfoBanner } from "@/components/guide/shared/InfoBanner";
import { SectionLabel } from "@/components/guide/shared/SectionLabel";
import { CodeBlock } from "@/components/guide/shared/CodeBlock";
import { StatusBadge } from "@/components/guide/shared/StatusBadge";

const PREREQUISITES = [
    { id: "meta", label: "Meta Business Account created", desc: "Required to own a WhatsApp Business Account (WABA).", link: "https://business.facebook.com" },
    { id: "phone", label: "Dedicated phone number ready", desc: "Must not be on any existing WhatsApp account. Virtual/VoIP numbers work.", link: null },
    { id: "channel", label: "WhatsApp channel enabled on Infobip", desc: "Check Settings → Channels, or contact support to activate the channel.", link: null },
    { id: "apikey", label: "API key generated", desc: "Settings → API Keys. You'll need this for every request.", link: null },
];

const REGISTER_SNIPPET = `curl -X POST \\
  https://{base_url}.api.infobip.com/whatsapp/1/embedded-signup \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "phoneNumber": "+447700900000",
    "businessName": "YourBrand",
    "businessDescription": "We help customers with X",
    "businessVertical": "RETAIL",
    "websiteUrl": "https://yourbrand.com",
    "countryCode": "GB"
  }'`;

const REGISTER_RESPONSE = `// 200 OK
{
  "id": "waba-id-abc123",
  "phoneNumber": "+447700900000",
  "status": "PENDING_VERIFICATION",
  "businessName": "YourBrand",
  "createdAt": "2024-06-01T09:00:00.000Z"
}`;

const VERTICALS = [
    "AUTOMOTIVE", "BEAUTY_SPA_SALON", "CLOTHING_APPAREL", "EDU",
    "ENTERTAINMENT", "FINANCE", "GROCERY", "HEALTH", "HOTEL",
    "NONPROFIT", "PROFESSIONAL_SERVICES", "RETAIL", "TRAVEL", "RESTAURANT",
];

export default function Step1() {
    const [checked, setChecked] = useState<Set<string>>(new Set());

    const toggle = (id: string) =>
        setChecked((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });

    const allReady = checked.size === PREREQUISITES.length;

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Registering a WhatsApp Business account via Infobip involves connecting your Meta
                Business Account through the embedded signup flow, then using the registration API
                to add your phone number. Complete the prerequisites first.
            </p>

            {/* Prerequisites */}
            <div>
                <SectionLabel>Prerequisites — check off before starting</SectionLabel>
                <div className="space-y-2">
                    {PREREQUISITES.map((item) => {
                        const isDone = checked.has(item.id);
                        return (
                            <label
                                key={item.id}
                                className={`flex items-start gap-3 border rounded-lg px-4 py-3 cursor-pointer transition
                                    ${isDone ? "border-green-200 bg-green-50/40" : "border-gray-200 hover:bg-gray-50"}`}
                            >
                                <input
                                    type="checkbox"
                                    checked={isDone}
                                    onChange={() => toggle(item.id)}
                                    className="mt-0.5 accent-violet-600 cursor-pointer"
                                />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className={`text-sm font-medium ${isDone ? "line-through text-gray-400" : "text-gray-700"}`}>
                                            {item.label}
                                        </span>
                                        {item.link && (
                                            <a href={item.link} target="_blank" rel="noreferrer"
                                                className="text-xs text-violet-600 hover:underline font-medium">
                                                Set up →
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                                </div>
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* Steps */}
            <StepList
                variant="violet"
                items={[
                    { text: <>In the Infobip portal go to <strong>Channels &amp; Numbers → WhatsApp → Add sender</strong> and complete the Meta embedded signup — this grants Infobip access to your WABA.</> },
                    { text: <>Once connected, register your phone number with the API call below.</> },
                    { text: <>Pick the correct <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">businessVertical</code> from the list at the bottom of this step — it shows on your public WhatsApp profile.</> },
                    { text: <>Poll the status endpoint until you see <StatusBadge status="active" dot /> — Meta verification usually takes 2–5 minutes.</> },
                ]}
            />

            {/* Registration call */}
            <div>
                <SectionLabel>Registration API call</SectionLabel>
                <CodeBlock code={REGISTER_SNIPPET} />
            </div>

            {/* Response */}
            <div>
                <SectionLabel>Expected response</SectionLabel>
                <CodeBlock code={REGISTER_RESPONSE} />
            </div>

            {/* Status flow */}
            <div>
                <SectionLabel>Registration status progression</SectionLabel>
                <div className="flex items-center gap-2 flex-wrap">
                    {[
                        { label: "PENDING_VERIFICATION", variant: "pending" as const },
                        { label: "VERIFIED", variant: "delivered" as const },
                        { label: "ACTIVE", variant: "active" as const },
                    ].map(({ label, variant }, i, arr) => (
                        <div key={label} className="flex items-center gap-2">
                            <StatusBadge status={variant} dot />
                            {i < arr.length - 1 && <span className="text-gray-300">→</span>}
                        </div>
                    ))}
                    <span className="text-gray-300 mx-1">·</span>
                    <StatusBadge status="rejected" dot />
                    <span className="text-xs text-gray-400">(number already on WhatsApp or tied to another WABA)</span>
                </div>
            </div>

            {/* Verticals */}
            <div>
                <SectionLabel>businessVertical options</SectionLabel>
                <div className="flex flex-wrap gap-1.5">
                    {VERTICALS.map((v) => (
                        <span key={v} className="font-mono text-xs bg-gray-100 text-gray-600 border border-gray-200 rounded px-2 py-0.5">
                            {v}
                        </span>
                    ))}
                </div>
            </div>

            {allReady
                ? <InfoBanner variant="tip">All prerequisites met — you're ready to make the registration call.</InfoBanner>
                : <InfoBanner variant="warning">Complete all prerequisites above before calling the registration endpoint.</InfoBanner>
            }
        </div>
    );
}
