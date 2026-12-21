'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Sparkles, User, RotateCcw } from 'lucide-react';
import { AI_DEMO_TABS, AiDemoTab } from '@/data/ai-demo';
import { useAnimation } from '@/components/animation';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

export function InteractiveAIChat({ compact = false }: { compact?: boolean }) {
  const { reducedMotion } = useAnimation();
  const [activeTabId, setActiveTabId] = useState<AiDemoTab['id']>('support');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeTab = AI_DEMO_TABS.find((t) => t.id === activeTabId) ?? AI_DEMO_TABS[0];

  const resetChat = (tab: AiDemoTab) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setStreamingText('');
    setMessages([
      {
        id: `${tab.id}-greeting`,
        role: 'assistant',
        text: tab.greeting,
      },
    ]);
  };

  useEffect(() => {
    resetChat(activeTab);
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, [activeTabId]);

  const handleSelectPrompt = (prompt: string, fullResponse: string) => {
    if (isTyping || streamingText) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: prompt,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      setIsTyping(false);

      if (reducedMotion) {
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: fullResponse },
        ]);
        return;
      }

      let cursor = 0;
      const chunk = 3;
      setStreamingText('');
      streamTimerRef.current = setInterval(() => {
        cursor += chunk;
        if (cursor >= fullResponse.length) {
          if (streamTimerRef.current) clearInterval(streamTimerRef.current);
          setStreamingText('');
          setMessages((prev) => [
            ...prev,
            { id: `a-${Date.now()}`, role: 'assistant', text: fullResponse },
          ]);
        } else {
          setStreamingText(fullResponse.slice(0, cursor));
        }
      }, 16);
    }, 520);
  };

  return (
    <div className="rounded-3xl glass-dark border border-teal-light/25 shadow-[0_28px_70px_rgba(0,0,0,0.48)] overflow-hidden">
      {/* Top Bar */}
      <div className="px-5 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 bg-white/[0.03]">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyber-blue animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-warm-white/90">
            Actorly AI Workflow
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-teal/20 border border-teal-light/30 font-mono text-[10px] uppercase tracking-wider text-teal-light">
            Simulated Demo
          </span>
        </div>

        <button
          type="button"
          onClick={() => resetChat(activeTab)}
          className="inline-flex items-center gap-1.5 text-xs text-warm-white/60 hover:text-white transition-colors"
          aria-label="Reset simulated chat"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="px-5 pt-4 flex items-center gap-2 border-b border-white/10 pb-3">
        {AI_DEMO_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-teal-dark to-sky-600 text-white shadow-[0_4px_16px_rgba(56,189,248,0.28)]'
                  : 'bg-white/5 text-warm-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Messages Area */}
      <div
        className={`p-5 space-y-4 overflow-y-auto ${
          compact ? 'h-[250px]' : 'h-[290px]'
        }`}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-7 h-7 rounded-full bg-teal/25 border border-teal-light/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5 text-cyber-blue" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-teal-dark/90 text-white rounded-br-sm border border-teal-light/30'
                    : 'bg-white/[0.06] text-warm-white/90 rounded-bl-sm border border-white/10'
                }`}
              >
                {msg.text}
              </div>
              {msg.role === 'user' && (
                <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5 text-warm-white/80" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-teal/25 border border-teal-light/40 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 text-cyber-blue" />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white/[0.06] border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-bounce" />
            </div>
          </div>
        )}

        {/* Progressive Streaming Message */}
        {streamingText && (
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-teal/25 border border-teal-light/40 flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-3.5 h-3.5 text-cyber-blue" />
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed bg-white/[0.06] text-warm-white/90 border border-white/10">
              {streamingText}
              <span className="inline-block w-1.5 h-3.5 ml-1 bg-cyber-blue align-middle animate-pulse" />
            </div>
          </div>
        )}
      </div>

      {/* Suggested Prompts */}
      <div className="px-5 py-4 border-t border-white/10 bg-black/20">
        <p className="font-mono text-[10px] uppercase tracking-widest text-warm-white/50 mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-cyber-blue" />
          Select a simulated prompt
        </p>
        <div className="flex flex-wrap gap-2">
          {activeTab.options.map((opt) => (
            <button
              key={opt.prompt}
              type="button"
              disabled={isTyping || Boolean(streamingText)}
              onClick={() => handleSelectPrompt(opt.prompt, opt.response)}
              className="text-left px-3 py-1.5 rounded-xl text-xs bg-white/[0.05] hover:bg-teal/20 border border-white/12 hover:border-cyber-blue/50 text-warm-white/85 hover:text-white transition-all duration-200 disabled:opacity-50"
            >
              {opt.prompt}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-warm-white/45">
          Deterministic local simulation — no external API keys or live customer data are called here.
        </p>
      </div>
    </div>
  );
}
