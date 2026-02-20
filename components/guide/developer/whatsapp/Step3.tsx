"use client";

import { useState } from "react";
import { StepList } from "@/components/guide/shared/StepList";
import { InfoBanner } from "@/components/guide/shared/InfoBanner";
import { SectionLabel } from "@/components/guide/shared/SectionLabel";
import { CodeBlock } from "@/components/guide/shared/CodeBlock";
import { DataTable } from "@/components/guide/shared/DataTable";

const MESSAGE_TYPES = [
    { type: "text", icon: "💬", desc: "Plain text from the user." },
    { type: "image", icon: "🖼️", desc: "Image attachment — payload includes a mediaUrl to download." },
    { type: "audio", icon: "🎤", desc: "Voice note or audio file." },
    { type: "video", icon: "🎬", desc: "Video attachment." },
    { type: "document", icon: "📄", desc: "Any file attachment — PDF, DOCX, etc." },
    { type: "location", icon: "📍", desc: "Latitude/longitude from the user sharing their location." },
    { type: "button", icon: "🔘", desc: "User tapped a quick reply button in one of your templates." },
    { type: "sticker", icon: "🎨", desc: "WhatsApp sticker. Usually safe to ignore in business flows." },
];

const HANDLERS = {
    node: `// Express.js inbound webhook handler
import express from "express";
const app = express();
app.use(express.json());

app.post("/whatsapp/inbound", (req, res) => {
  const { results } = req.body;

  for (const msg of results) {
    const { from, to, messageId, receivedAt, message } = msg;

    console.log(\`Inbound from \${from} → \${to}\`);
    console.log(\`Type: \${message.type}\`);

    switch (message.type) {
      case "TEXT":
        handleText(from, message.text.body);
        break;
      case "IMAGE":
        handleMedia(from, message.image.url);
        break;
      case "BUTTON":
        handleQuickReply(from, message.button.payload);
        break;
      default:
        console.log("Unhandled message type:", message.type);
    }
  }

  res.sendStatus(200); // Always respond 200
});

function handleText(from, text) {
  // Open a 24hr session — reply with freeform or another template
  console.log(\`Text from \${from}: \${text}\`);
}

function handleMedia(from, url) {
  // Download media from url (requires your API key in the request)
  console.log(\`Media from \${from}: \${url}\`);
}

function handleQuickReply(from, payload) {
  // Route based on button payload
  console.log(\`Quick reply from \${from}: \${payload}\`);
}

app.listen(3000);`,
    python: `# FastAPI inbound webhook handler
from fastapi import FastAPI, Request

app = FastAPI()

@app.post("/whatsapp/inbound")
async def inbound_handler(request: Request):
    body = await request.json()
    results = body.get("results", [])

    for msg in results:
        sender    = msg["from"]
        msg_type  = msg["message"]["type"]
        received  = msg["receivedAt"]

        print(f"Inbound {msg_type} from {sender} at {received}")

        if msg_type == "TEXT":
            text = msg["message"]["text"]["body"]
            handle_text(sender, text)
        elif msg_type == "IMAGE":
            url = msg["message"]["image"]["url"]
            handle_media(sender, url)
        elif msg_type == "BUTTON":
            payload = msg["message"]["button"]["payload"]
            handle_quick_reply(sender, payload)

    return {"status": "ok"}

def handle_text(sender, text):
    print(f"Text from {sender}: {text}")

def handle_media(sender, url):
    print(f"Media from {sender}: {url}")

def handle_quick_reply(sender, payload):
    print(f"Quick reply from {sender}: {payload}")`,
};

const PAYLOAD = `// POST to your webhook URL
{
  "results": [{
    "from": "447700900001",
    "to": "447700900000",
    "integrationType": "WHATSAPP",
    "receivedAt": "2024-06-01T09:01:00.000+0000",
    "messageId": "inbound-msg-abc123",
    "pairedMessageId": null,
    "callbackData": null,
    "message": {
      "type": "TEXT",
      "text": { "body": "Hi, I need help with my order" }
    },
    "contact": {
      "name": { "firstName": "John", "lastName": "Doe" },
      "phones": [{ "phone": "447700900001", "wa_id": "447700900001" }]
    },
    "price": { "pricePerMessage": 0.005, "currency": "EUR" }
  }]
}`;

export default function Step3() {
    const [activeType, setActiveType] = useState<string | null>(null);
    const [lang, setLang] = useState<"node" | "python">("node");

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                When a user sends your WhatsApp number a message, Infobip forwards it to your
                webhook as a <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">POST</code> request.
                Receiving and handling inbound messages is what opens the 24-hour free-form reply
                window — critical for customer service flows.
            </p>

            {/* Register webhook steps */}
            <StepList
                variant="violet"
                items={[
                    { text: <>Deploy a public <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">POST</code> endpoint (use <a href="#" className="text-violet-600 underline">ngrok</a> locally for testing).</> },
                    { text: <>In the portal go to <strong>Channels &amp; Numbers → WhatsApp → your number → Incoming messages</strong>.</> },
                    { text: <>Set your webhook URL and click <strong>Save</strong>. Infobip will send a verification ping — respond with <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">200</code>.</> },
                    { text: <>Send a WhatsApp message to your number and check your server logs for the inbound payload.</> },
                    { text: <>Reply within <strong>24 hours</strong> using the freeform text endpoint to stay in the service window.</> },
                ]}
            />

            {/* Inbound message types */}
            <div>
                <SectionLabel>Inbound message types — click each to learn more</SectionLabel>
                <div className="grid grid-cols-4 gap-2">
                    {MESSAGE_TYPES.map(({ type, icon, desc }) => (
                        <button
                            key={type}
                            onClick={() => setActiveType(activeType === type ? null : type)}
                            className={`text-left border rounded-lg p-2.5 space-y-0.5 transition
                                ${activeType === type
                                    ? "border-violet-300 bg-violet-50 shadow-sm"
                                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                                }`}
                        >
                            <p className="text-lg">{icon}</p>
                            <p className={`text-xs font-bold ${activeType === type ? "text-violet-700" : "text-gray-700"}`}>
                                {type}
                            </p>
                        </button>
                    ))}
                </div>
                {activeType && (
                    <div className="mt-2 border border-violet-100 bg-violet-50/60 rounded-lg px-4 py-2.5">
                        <p className="text-xs text-violet-800">
                            <strong>{activeType}:</strong> {MESSAGE_TYPES.find((t) => t.type === activeType)?.desc}
                        </p>
                    </div>
                )}
            </div>

            {/* Inbound payload */}
            <div>
                <SectionLabel>Example inbound payload</SectionLabel>
                <CodeBlock code={PAYLOAD} />
            </div>

            {/* Handler code */}
            <div>
                <SectionLabel>Webhook handler</SectionLabel>
                <CodeBlock
                    tabs={[
                        { id: "node", label: "Node.js", code: HANDLERS.node },
                        { id: "python", label: "Python", code: HANDLERS.python },
                    ]}
                />
            </div>

            {/* Freeform reply */}
            <div>
                <SectionLabel>Reply with freeform text (within 24-hour window)</SectionLabel>
                <CodeBlock
                    code={`curl -X POST \\
  https://{base_url}.api.infobip.com/whatsapp/1/message/text \\
  -H 'Authorization: App YOUR_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "from": "447700900000",
    "to": "447700900001",
    "messageId": "reply-msg-001",
    "content": {
      "text": "Hi John! Let me look into that order for you."
    }
  }'`}
                />
            </div>

            {/* Key payload fields */}
            <div>
                <SectionLabel>Key inbound payload fields</SectionLabel>
                <DataTable
                    headers={["Field", "Description"]}
                    monoFirstCol
                    rows={[
                        ["from", "Sender's WhatsApp number — use this as the 'to' in your reply"],
                        ["message.type", "TEXT / IMAGE / AUDIO / VIDEO / DOCUMENT / LOCATION / BUTTON"],
                        ["message.text.body", "The text content when type is TEXT"],
                        ["message.button.payload", "The payload value of the quick reply button tapped"],
                        ["message.image.url", "Temporary URL to download the image (expires in 10 min)"],
                        ["receivedAt", "ISO-8601 timestamp of when Infobip received the message"],
                        ["contact.name", "User's WhatsApp display name if available"],
                    ]}
                />
            </div>

            <InfoBanner variant="warning">
                <strong>24-hour window:</strong> After a user messages you, you have exactly 24 hours
                to reply with free-form text. After that, you must use a template again. Track{" "}
                <code className="bg-orange-100 px-1 rounded text-xs">receivedAt</code> in your
                database to know when each window expires.
            </InfoBanner>
        </div>
    );
}
