"use client";

import React, { useState } from "react";
import { ChevronLeft, MessageSquareText, Send, ShieldCheck } from "lucide-react";
import { useParkVolt } from "@/lib/store";

export function AiSupportScreen() {
  const { aiMessages, sendAiSupportMessage, setMobileScreen, userRole } =
    useParkVolt();
  const [input, setInput] = useState("");

  const quickPrompts = [
    "Someone is parked in my spot",
    "Dispute overstay fine",
    "I left early, refund policy?",
    "How does Gate PIN check-in work?",
  ];

  const submit = (text: string) => {
    if (!text.trim()) return;
    sendAiSupportMessage(text);
    setInput("");
  };

  return (
    <div className="max-w-[760px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E8E1D5] flex flex-col h-[calc(100dvh-165px)] lg:h-[calc(100vh-170px)] min-h-[420px] overflow-hidden pv-enter">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E8E1D5] shrink-0">
        <button
          type="button"
          onClick={() =>
            setMobileScreen(
              userRole === "vendor" ? "vendor-dashboard" : "driver-home"
            )
          }
          className="h-9 w-9 rounded-xl bg-[#FBF9F5] border border-[#E8E1D5] flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 text-[#222120]" />
        </button>
        <div className="text-center">
          <p className="text-sm font-semibold text-[#222120] flex items-center justify-center gap-1.5">
            <MessageSquareText className="w-4 h-4 text-[#D45B29]" />
            <span>ParkVolt Help &amp; Auto-Refunds</span>
          </p>
          <p className="text-[11px] text-[#7A7267]">
            Always online • Instant UPI &amp; Wallet Refunds
          </p>
        </div>
        <div className="w-9" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto clean-scroll p-4 space-y-3 bg-[#FBF9F5]">
        {aiMessages.map((m) => {
          const isUser = m.sender === "user";
          return (
            <div
              key={m.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  isUser
                    ? "bg-[#222120] text-[#FFFFFF] rounded-br-sm"
                    : "bg-[#FFFFFF] text-[#222120] border border-[#E8E1D5] rounded-bl-sm"
                }`}
              >
                {m.policyTag && (
                  <div className="mb-1.5 inline-flex items-center gap-1 rounded-md bg-[#FDF0E8] border border-[#F5CDB9] px-2 py-0.5 text-[10px] font-semibold text-[#B5451B]">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{m.policyTag}</span>
                  </div>
                )}
                <p>{m.text}</p>
                {m.actionTaken && (
                  <div className="mt-2 rounded-lg bg-[#222120] text-[#FFFFFF] px-2.5 py-1 text-[10px] font-semibold inline-block">
                    {m.actionTaken}
                  </div>
                )}
              </div>
              <span className="mt-1 text-[10px] text-[#7A7267] px-1">
                {m.timestamp}
              </span>
            </div>
          );
        })}
      </div>

      {/* Quick Prompts + Input */}
      <div className="p-4 border-t border-[#E8E1D5] bg-[#FFFFFF] space-y-3 shrink-0">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {quickPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => submit(p)}
              className="px-3 py-1.5 rounded-xl bg-[#F0EBE1] border border-[#E8E1D5] text-[11px] font-medium text-[#222120] hover:border-[#D45B29] hover:bg-[#FDF0E8] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {p}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about gate PIN, refunds, or bays..."
            className="flex-1 min-w-0 rounded-xl bg-[#FBF9F5] border border-[#E8E1D5] px-3.5 py-2.5 text-base sm:text-xs text-[#222120] placeholder:text-[#7A7267] focus:outline-none focus:border-[#222120]"
          />
          <button
            type="submit"
            className="h-11 px-4 rounded-xl bg-[#D45B29] text-[#FFFFFF] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#B5451B] active:scale-95 cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
