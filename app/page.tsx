"use client";

import { EmailSVG, ImportContactsSVG, InviteTeamSVG, PricingSVG, SmsSVG, ViberSVG, VoiceSVG, WhatsAppSVG } from "@/components/SVG";
import { answers, conversations, moments } from "@/public";
import { motion } from "framer-motion";
import { BadgeQuestionMark, BookText, CircleFadingPlus, CodeXml, Form, Info, SquareTerminal, TableOfContents } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const CHANNELS = [
  { id: "sms", name: "SMS", icon: SmsSVG, messages: { used: 99, total: 100 } },
  { id: "whatsapp", name: "WhatsApp", icon: WhatsAppSVG, messages: { used: 45, total: 100 } },
  { id: "email", name: "Email", icon: EmailSVG, messages: { used: 78, total: 100 } },
  { id: "viber", name: "Viber", icon: ViberSVG, messages: { used: 12, total: 100 } },
  { id: "voice", name: "Voice", icon: VoiceSVG, messages: { used: 34, total: 100 } },
];

const VISIBLE_CHANNELS = ["sms", "whatsapp"];
const DISABLED_CHANNELS = ["whatsapp"];
const SHOW_ADD_CHANNEL_BUTTON = false;

export default function Home() {
  const [activeTab, setActiveTab] = useState("sms");

  const activeChannel = CHANNELS.find((channel) => channel.id === activeTab);
  const progress = activeChannel ? (activeChannel.messages.used / activeChannel.messages.total) * 100 : 0;

  const getColorClasses = () => {
    if (progress > 80) {
      return {
        tab: "border-red-600 bg-red-50/50 text-red-700",
        progress: "bg-red-500",
        button: "border-red-600 bg-red-50/50 text-red-700"
      };
    } else if (progress > 50) {
      return {
        tab: "border-yellow-600 bg-yellow-50/50 text-yellow-700",
        progress: "bg-yellow-500",
        button: "border-yellow-600 bg-yellow-50/50 text-yellow-700"
      };
    } else {
      return {
        tab: "border-green-600 bg-green-50/50 text-green-700",
        progress: "bg-green-500",
        button: "border-green-600 bg-green-50/50 text-green-700"
      };
    }
  };

  const colorClasses = getColorClasses();

  return (
    <main className="w-full md:w-[65vw] mx-auto space-y-4 md:space-y-6">

      {/* ── Get started with channels ── */}
      <div className="bg-white rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">

        {/* Top Section */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-lg md:text-2xl font-semibold">Get started with channels</h1>

          <div className="flex items-center gap-3 md:gap-6">
            <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-gray-600">
              <Info strokeWidth={1.25} size={16} className="flex-shrink-0" />
              <p>Free trial has ended</p>
            </div>
            <Link
              href=""
              className="text-xs md:text-sm px-3 py-2 md:px-5 md:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium whitespace-nowrap"
            >
              Upgrade Now
            </Link>
          </div>
        </div>

        {/* Tab Section */}
        <div className="space-y-4 md:space-y-6">
          {/* Tab Header */}
          <div className="flex items-center gap-2 md:gap-3 pb-2 flex-wrap">
            {CHANNELS.map((channel) => {
              const Icon = channel.icon;
              const isVisible = VISIBLE_CHANNELS.includes(channel.id);
              const isDisabled = DISABLED_CHANNELS.includes(channel.id);

              if (!isVisible) return null;

              return (
                <button
                  key={channel.id}
                  onClick={() => !isDisabled && setActiveTab(channel.id)}
                  disabled={isDisabled}
                  className={`relative flex items-center gap-1.5 md:gap-2 border rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm whitespace-nowrap transition-all
                    ${isDisabled
                      ? "border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed opacity-60"
                      : activeTab === channel.id
                        ? `${colorClasses.tab} shadow-sm`
                        : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                    }`}
                >
                  <Icon />
                  <span className="font-medium">{channel.name}</span>
                  {isDisabled && (
                    <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[9px] md:text-[10px] font-bold px-1 md:px-1.5 py-0.5 rounded">
                      BETA
                    </span>
                  )}
                </button>
              );
            })}

            {SHOW_ADD_CHANNEL_BUTTON && (
              <button className="flex items-center gap-2 border border-dashed border-gray-300 rounded-lg px-3 py-1.5 md:px-4 md:py-2.5 hover:border-gray-400 hover:bg-gray-50 transition whitespace-nowrap text-xs md:text-sm">
                <CircleFadingPlus strokeWidth={1.25} size={18} />
                <span className="font-medium">Add Channel</span>
              </button>
            )}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-start gap-3 md:gap-4 bg-gradient-to-br from-slate-50 to-gray-50 rounded-lg p-4 md:p-6 border border-gray-200"
          >
            <h2 className="text-sm md:text-lg font-medium text-gray-900">
              Test how message sending works before deciding to commit.
            </h2>

            <div className="flex items-center gap-2 text-xs md:text-sm text-gray-700">
              <p className="font-medium">Free {activeChannel?.name} messages</p>
              <BadgeQuestionMark strokeWidth={1.25} size={16} className="text-gray-400 cursor-help" />
            </div>

            {/* Progress Section */}
            <div className="w-full space-y-1.5 md:space-y-2">
              <div className="flex items-center justify-between text-xs md:text-sm">
                <p className="font-semibold text-gray-900">
                  {activeChannel?.messages.used} of {activeChannel?.messages.total}
                </p>
                <p className="text-gray-500">{Math.round(progress)}% used</p>
              </div>

              <div className="w-full h-2 md:h-2.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`h-full rounded-full ${colorClasses.progress}`}
                />
              </div>
            </div>

            <button className={`mt-1 md:mt-2 px-4 py-2 md:px-6 md:py-2.5 border text-xs md:text-sm font-medium rounded-lg transition shadow-sm hover:shadow ${colorClasses.button}`}>
              Start Testing
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── Shortcuts ── */}
      <div className="space-y-3 md:space-y-4">
        <h1 className="text-sm md:text-base font-semibold">Shortcuts to important actions</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">

          <div className="bg-white rounded-lg flex items-start gap-3 md:gap-4 p-3 md:p-4">
            <span className="p-1.5 md:p-2 bg-purple-300 rounded-lg flex-shrink-0"><ImportContactsSVG /></span>
            <div className="flex flex-col gap-1 md:gap-2">
              <h1 className="text-sm md:text-base font-semibold">Import contacts</h1>
              <p className="text-xs md:text-sm text-gray-600">Easily import your contacts here so you can start sending targeted messages.</p>
              <Link href='' className="text-xs md:text-sm underline">Import file</Link>
            </div>
          </div>

          <div className="bg-white rounded-lg flex items-start gap-3 md:gap-4 p-3 md:p-4">
            <span className="p-1.5 md:p-2 bg-green-300 rounded-lg flex-shrink-0"><InviteTeamSVG /></span>
            <div className="flex flex-col gap-1 md:gap-2">
              <h1 className="text-sm md:text-base font-semibold">Invite your team</h1>
              <p className="text-xs md:text-sm text-gray-600">Bring your team here with their own username and password.</p>
              <Link href='' className="text-xs md:text-sm underline">Add Users</Link>
            </div>
          </div>

          <div className="bg-white rounded-lg flex items-start gap-3 md:gap-4 p-3 md:p-4">
            <span className="p-1.5 md:p-2 bg-orange-300 rounded-lg flex-shrink-0"><PricingSVG /></span>
            <div className="flex flex-col gap-1 md:gap-2">
              <h1 className="text-sm md:text-base font-semibold">Pricing</h1>
              <p className="text-xs md:text-sm text-gray-600">Find detailed pricing for every country and compare plans.</p>
              <Link href='' className="text-xs md:text-sm underline">Check pricing</Link>
            </div>
          </div>

        </div>
      </div>

      {/* ── Resources + API ── */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4">
        <div className="bg-white md:col-span-2 p-4 md:p-6 space-y-3 md:space-y-4 rounded-lg">
          <h1 className="text-sm md:text-base font-semibold">Resources</h1>

          <div className="flex flex-col gap-3 md:gap-4 items-start">
            {[
              { icon: <Form strokeWidth={1.5} size={16} />, label: "Documentation hub" },
              { icon: <BadgeQuestionMark strokeWidth={1.5} size={16} />, label: "Help and support" },
              { icon: <TableOfContents strokeWidth={1.5} size={16} />, label: "FAQ" },
              { icon: <BookText strokeWidth={1.5} size={16} />, label: "Infobip Academy" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-gray-500 flex-shrink-0">{icon}</span>
                <p className="text-xs md:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white md:col-span-3 p-4 md:p-6 space-y-3 md:space-y-4 rounded-lg">
          <h1 className="text-sm md:text-base font-semibold">API keys and dev resources</h1>

          <div className="flex flex-col gap-3 md:gap-4 items-start">
            {[
              { icon: <CodeXml strokeWidth={1.5} size={16} />, label: "Manage API keys" },
              { icon: <SquareTerminal strokeWidth={1.5} size={16} />, label: "API docs" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-gray-500 flex-shrink-0">{icon}</span>
                <p className="text-xs md:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products ── */}
      <div className="bg-white rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">
        <div>
          <h1 className="text-base md:text-lg font-semibold">Your business results, multiplied</h1>
          <p className="text-xs md:text-sm text-gray-500 mt-0.5">Discover products designed to help you achieve more.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            {
              src: moments,
              title: "Moments",
              desc: "Automated messaging campaigns that react to customer actions and behaviors in real time.",
            },
            {
              src: conversations,
              title: "Conversations",
              desc: "Unified inbox to organize customer messages, social media comments, emails, calls, and more, all in one place.",
            },
            {
              src: answers,
              title: "Answers",
              desc: "Chatbots designed to answer customer questions quickly and efficiently, without needing to know how to code.",
            },
          ].map(({ src, title, desc }) => (
            <div key={title} className="border border-gray-300 rounded-lg p-4 md:p-8 space-y-4 md:space-y-6">
              <Image src={src} alt={title} />
              <div className="flex flex-col gap-1 md:gap-2">
                <h1 className="text-sm md:text-base font-semibold">{title}</h1>
                <p className="text-xs md:text-sm text-gray-600">{desc}</p>
                <Link href='' className="text-xs md:text-sm underline mt-1">Discover more</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}