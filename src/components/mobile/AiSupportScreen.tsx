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
  ];

  const submit = (text: string) => {
    if (!text.trim()) return;
    sendAiSupportMessage(text);
    setInput("");
  };

  return (
    <div className="max-w-[760px] mx-auto rounded-2xl bg-[#FFFFFF] border border-[#E5E4E0] flex flex-col h-[calc(100dvh-165px)] lg:h-[calc(100vh-170px)] min-h-[420px] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E5E4E0] shrink-0">
        <button
          type="button"
          onClick={() =>
            setMobileScreen(
              userRole === "vendor" ? "vendor-dashboard" : "driver-home"
            )
          }
          className="h-9 w-9 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="text-center">
          <p className="text-sm font-semibold text-[#18181B] flex items-center justify-center gap-1.5">
            <MessageSquareText className="w-4 h-4 text-[#D97706]" />
            <span>AI Support &amp; Auto-Refund Desk</span>
          </p>
          <p className="text-[11px] text-[#71717A]">
            Deterministic policy guardrails • Instant Razorpay refunds
          </p>
        </div>
        <div className="w-9" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto clean-scroll p-4 space-y-3 bg-[#F7F7F6]">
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
                    ? "bg-[#18181B] text-[#FFFFFF] rounded-br-sm"
                    : "bg-[#FFFFFF] text-[#18181B] border border-[#E5E4E0] rounded-bl-sm"
                }`}
              >
                {m.policyTag && (
                  <div className="mb-1.5 inline-flex items-center gap-1 rounded-md bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 text-[10px] font-semibold text-[#B45309]">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{m.policyTag}</span>
                  </div>
                )}
                <p>{m.text}</p>
                {m.actionTaken && (
                  <div className="mt-2 rounded-lg bg-[#18181B] text-[#FFFFFF] px-2.5 py-1 text-[10px] font-semibold inline-block">
                    {m.actionTaken}
                  </div>
                )}
              </div>
              <span className="mt-1 text-[10px] text-[#71717A] px-1">
                {m.timestamp}
              </span>
            </div>
          );
        })}
      </div>

      {/* Quick Prompts + Input */}
      <div className="p-4 border-t border-[#E5E4E0] bg-[#FFFFFF] space-y-3 shrink-0">
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => submit(p)}
              className="px-3 py-1.5 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] text-[11px] font-medium text-[#18181B] hover:border-[#D97706] hover:bg-[#FEF3C7]/40 transition-colors cursor-pointer"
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
            placeholder="Describe parking or refund issue..."
            className="flex-1 min-w-0 rounded-xl bg-[#F7F7F6] border border-[#E5E4E0] px-3.5 py-2.5 text-base sm:text-xs text-[#18181B] placeholder:text-[#71717A] focus:outline-none focus:border-[#18181B]"
          />
          <button
            type="submit"
            className="h-11 px-4 rounded-xl bg-[#18181B] text-[#FFFFFF] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#27272A] active:scale-95 cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5 text-[#D97706]" strokeWidth={1.75} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
