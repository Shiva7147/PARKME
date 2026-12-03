"use client";

import React, { useState } from "react";
import { MessageSquareText, Send, X } from "lucide-react";
import { useParkVolt } from "@/lib/store";

export function FloatingHelpBot() {
  const {
    viewMode,
    mobileScreen,
    setMobileScreen,
    aiMessages,
    sendAiSupportMessage,
    activeBooking,
  } = useParkVolt();

  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [hintDismissed, setHintDismissed] = useState(false);

  if (viewMode === "admin" || mobileScreen === "ai-support" || mobileScreen === "driver-book") {
    return null;
  }

  const latestMsg = aiMessages[aiMessages.length - 1];
  const contextualHint = activeBooking
    ? activeBooking.state === "RESERVED"
      ? `Bay ready! Ask me about Gate PIN #${activeBooking.gatePin}`
      : "Parked live — ask to extend or dispute charges"
    : "Need help finding a bay or instant refund?";

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendAiSupportMessage(text);
    setText("");
  };

  return (
    <div className="fixed bottom-[76px] lg:bottom-6 right-4 z-30 flex flex-col items-end gap-2">
      {open ? (
        <div className="w-[310px] sm:w-[340px] rounded-2xl bg-[#FFFFFF] border border-[#E8E1D5] shadow-xl overflow-hidden pv-enter">
          <div className="bg-[#222120] text-[#FFFFFF] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#E9A13B]" />
              <div>
                <p className="text-xs font-semibold">ParkVolt Help Assistant</p>
                <p className="text-[10px] text-[#D6CBB9]">Always online • Instant replies</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setMobileScreen("ai-support");
                }}
                className="px-2 py-1 rounded-lg bg-[#33302E] text-[10px] font-medium text-[#FFFFFF] hover:bg-[#D45B29] cursor-pointer"
              >
                Full Chat
              </button>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="text-[#D6CBB9] hover:text-[#FFFFFF] cursor-pointer p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-h-[220px] overflow-y-auto clean-scroll p-3 space-y-2 bg-[#FBF9F5]">
            {aiMessages.slice(-4).map((m) => (
              <div
                key={m.id}
                className={`rounded-xl px-3 py-2 text-[11px] leading-relaxed ${
                  m.sender === "user"
                    ? "ml-6 bg-[#222120] text-[#FFFFFF]"
                    : "mr-4 bg-[#FFFFFF] border border-[#E8E1D5] text-[#222120]"
                }`}
              >
                <p>{m.text}</p>
              </div>
            ))}
          </div>

          <div className="px-3 pt-2 pb-1 bg-[#FFFFFF] border-t border-[#E8E1D5] flex gap-1.5 overflow-x-auto no-scrollbar">
            {["Bay occupied", "Refund policy", "Overstay help"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendAiSupportMessage(q)}
                className="px-2.5 py-1 rounded-lg bg-[#F0EBE1] text-[10px] font-medium text-[#222120] whitespace-nowrap cursor-pointer hover:bg-[#FDF0E8]"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="p-2.5 bg-[#FFFFFF] flex items-center gap-1.5"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 min-w-0 rounded-xl bg-[#FBF9F5] border border-[#E8E1D5] px-3 py-2 text-base sm:text-xs text-[#222120] focus:outline-none focus:border-[#222120]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="h-9 w-9 rounded-xl bg-[#D45B29] text-[#FFFFFF] flex items-center justify-center hover:bg-[#B5451B] cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        !hintDismissed && (
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#E8E1D5] pl-3 pr-2 py-1.5 shadow-sm text-[11px] text-[#222120]">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-left cursor-pointer hover:text-[#D45B29] font-medium"
            >
              {latestMsg?.sender === "ai" && aiMessages.length > 1
                ? latestMsg.policyTag ?? contextualHint
                : contextualHint}
            </button>
            <button
              type="button"
              aria-label="Dismiss hint"
              onClick={() => setHintDismissed(true)}
              className="text-[#7A7267] hover:text-[#222120] cursor-pointer p-0.5"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )
      )}

      <button
        type="button"
        aria-label="Open ParkVolt Help Chatbot"
        onClick={() => setOpen((o) => !o)}
        className="h-12 px-4 rounded-full bg-[#222120] text-[#FFFFFF] shadow-lg border border-[#33302E] flex items-center gap-2 hover:bg-[#33302E] active:scale-95 transition-transform cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-[#E9A13B]" />
        <MessageSquareText className="w-4 h-4 text-[#D45B29]" strokeWidth={1.85} />
        <span className="text-xs font-semibold">Help Chat</span>
      </button>
    </div>
  );
}
