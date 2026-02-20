"use client";

import { Checklist } from "@/components/guide/shared/Checklist";
import { InfoBanner } from "@/components/guide/shared/InfoBanner";
import { SectionLabel } from "@/components/guide/shared/SectionLabel";
import { DataTable } from "@/components/guide/shared/DataTable";
import { CodeBlock } from "@/components/guide/shared/CodeBlock";

const CHECKLIST_ITEMS = [
    {
        id: "waba",
        label: "WABA status is ACTIVE",
        urgent: true,
        detail: "Check Channels & Numbers → WhatsApp → your sender. Status must be ACTIVE before any message can be sent.",
    },
    {
        id: "templates",
        label: "At least one template is APPROVED",
        urgent: true,
        detail: "Go to WhatsApp → Message Templates. You need at least one APPROVED template to initiate outbound messages to users.",
    },
    {
        id: "envswap",
        label: "Production API key in your environment",
        urgent: true,
        detail: "Swap INFOBIP_API_KEY to your production key. Keep test and production keys strictly separate.",
    },
    {
        id: "webhook",
        label: "Inbound webhook registered and tested",
        urgent: true,
        detail: "Settings → WhatsApp → Incoming messages. Verify your endpoint receives and returns 200 on live traffic.",
    },
    {
        id: "window",
        label: "24-hour session window tracking implemented",
        urgent: true,
        detail: "Store receivedAt for each inbound message. After 24h you must use a template — free-form replies will be rejected by the API.",
    },
    {
        id: "errors",
        label: "Error handling and retry logic in place",
        urgent: false,
        detail: "Retry on 5xx with exponential backoff. Never retry on 4xx — fix the request payload first. Log all messageIds for support queries.",
    },
    {
        id: "optout",
        label: "Opt-out handling implemented",
        urgent: false,
        detail: "Listen for users replying STOP. Remove them from your send list immediately — continued sends to opted-out users can get your number disabled.",
    },
    {
        id: "ratelimits",
        label: "Rate limits understood for your tier",
        urgent: false,
        detail: "Default is 80 messages/second. Bulk sends should be paced. Check your plan in Settings → Account.",
    },
    {
        id: "quality",
        label: "Quality rating monitoring set up",
        urgent: false,
        detail: "Meta assigns HIGH / MEDIUM / LOW quality ratings based on user reports. Monitor daily in Meta Business Manager for the first two weeks.",
    },
];

const STATUS_SNIPPET = `curl -X GET \\
  https://{base_url}.api.infobip.com/whatsapp/1/senders/447700900000 \\
  -H 'Authorization: App YOUR_API_KEY'

// 200 OK
{
  "sender": "447700900000",
  "status": "ACTIVE",
  "quality": "HIGH",
  "messagingLimit": "TIER_100K",
  "verifiedName": "YourBrand"
}`;

export default function Step4() {
    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                WhatsApp has stricter go-live requirements than SMS or email — Meta actively monitors
                message quality and can restrict or permanently disable numbers that generate spam
                reports. Work through every item below before switching on production traffic.
            </p>

            {/* Pre-launch checklist */}
            <Checklist
                variant="violet"
                items={CHECKLIST_ITEMS}
                doneMessage="All checks passed — ready to go live on WhatsApp! 🚀"
                doneDetail="Switch your environment to production credentials and start sending. Monitor your quality rating daily for the first two weeks."
                partialMessage="Critical items done. Complete the remaining steps before scaling up volume."
            />

            {/* Check sender status */}
            <div>
                <SectionLabel>Check sender status via API</SectionLabel>
                <CodeBlock code={STATUS_SNIPPET} />
            </div>

            {/* Quality ratings */}
            <div>
                <SectionLabel>Phone number quality ratings</SectionLabel>
                <DataTable
                    headers={["Rating", "", "What it means"]}
                    rows={[
                        ["HIGH", "✅", "Full messaging limits. Maintain by keeping block/spam report rates low."],
                        ["MEDIUM", "⚠️", "Reduced limits. Audit your opt-in quality and message relevance."],
                        ["LOW", "🔴", "Severely restricted. Risk of permanent disablement. Pause sends and investigate immediately."],
                    ]}
                />
            </div>

            {/* Messaging tiers */}
            <div>
                <SectionLabel>WhatsApp messaging tiers</SectionLabel>
                <DataTable
                    headers={["Tier", "Daily unique users", "Notes"]}
                    monoFirstCol
                    rows={[
                        ["TIER_1K", "1,000 / day", "All new numbers start here"],
                        ["TIER_10K", "10,000 / day", "Unlocked after 7 days of quality sends at TIER_1K limit"],
                        ["TIER_100K", "100,000 / day", "Unlocked after 7 days of quality sends at TIER_10K limit"],
                        ["TIER_UNLIMITED", "Unlimited", "Requires explicit Meta approval"],
                    ]}
                />
                <p className="text-xs text-gray-400 mt-1.5">
                    Tier upgrades happen automatically — Meta promotes your number after observing
                    7 consecutive days of high-quality sends at your current tier's limit.
                </p>
            </div>

            <InfoBanner variant="danger">
                <strong>Never blast cold lists on WhatsApp.</strong> High block or spam-report rates
                directly lower your quality rating and can permanently disable your number. Only
                message users who have explicitly opted in to WhatsApp communications from your business.
            </InfoBanner>

            <InfoBanner variant="tip">
                <strong>Warm up slowly.</strong> Start with ~250 unique users/day for the first
                week, then double each week as Meta observes your quality. Sudden volume spikes
                trigger automatic rate limiting even on HIGH-quality numbers.
            </InfoBanner>
        </div>
    );
}
