"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, Loader2, Sparkles, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

/**
 * AIChatBot v2 - The Branded Digital Assistant.
 * Elegant, organic, and intelligent feel.
 */
export const AIChatBot = ({ 
  config, 
  projectId, 
  forceOpen, 
  onClose, 
  onOpen, 
  hideFloatingButton, 
  onNotification, 
  activeLang = "el",
  proactive = true 
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  
  // Translation Map for UI labels
  const ui = {
    el: { placeholder: "Γράψτε εδώ...", limit: "Όριο μηνυμάτων!", concierge: "Ψηφιακός Βοηθός", error: "Σφάλμα: Δοκιμάστε ξανά!" },
    en: { placeholder: "Write here...", limit: "Message limit reached!", concierge: "Digital Concierge", error: "Error: Please try again!" },
    uk: { placeholder: "Напишіть тут...", limit: "Ліміт повідомлень!", concierge: "Цифровий помічник", error: "Помилка: Спробуйте ще раз!" }
  }[activeLang] || ui.el;

  // Use either internal or external state
  const isOpen = forceOpen !== undefined ? forceOpen : internalOpen;
  
  const setIsOpen = (val) => {
    if (forceOpen !== undefined && !val && onClose) {
      onClose();
    }
    setInternalOpen(val);
  };

  const getLocalized = (val) => typeof val === 'object' ? (val[activeLang] || val['el'] || "") : val;

  const botSettings = config?.features?.chatBot || { enabled: true, knowledge: {} };
  const botName = getLocalized(botSettings.botName) || "Assistant";
  const welcomeMsg = getLocalized(botSettings.welcomeMessage) || "How can I help you?";

  const [messages, setMessages] = useState([
    { role: "assistant", content: welcomeMsg }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [userMessagesCount, setUserMessagesCount] = useState(0);
  const [showNotification, setShowNotification] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const scrollRef = useRef(null);

  const messageLimit = botSettings.messageLimit || 10;
  const isLimitReached = userMessagesCount >= messageLimit;
  const botColor = botSettings.primaryColor || config?.theme?.colors?.primary || '#000000';
  const botAvatar = botSettings.avatarUrl;

  // Sync welcome message if it changes in admin or lang switches
  useEffect(() => {
    setMessages([{ role: "assistant", content: welcomeMsg }]);
  }, [welcomeMsg]);

  // Proactive notification trigger
  useEffect(() => {
    if (!hasOpened && !isOpen) {
      const timer = setTimeout(() => {
        // Only show bubble if proactive is true and NOT hidden
        if (proactive && !hideFloatingButton) {
          setShowNotification(true);
        }
        // Always trigger notification callback for the dock/external UI
        if (onNotification) {
          onNotification(true);
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [hasOpened, isOpen, hideFloatingButton, onNotification, proactive]);

  const handleOpen = () => {
    if (onOpen) onOpen();
    setIsOpen(true);
    setHasOpened(true);
    setShowNotification(false);
    if (onNotification) onNotification(false);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping || isLimitReached) return;

    setUserMessagesCount(prev => prev + 1);
    const userMessage = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: currentInput, 
          projectId: projectId || 'global',
          activeLang // Pass active language to the AI
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Unknown API Error");
      }
      
      const aiResponse = { 
        role: "assistant", 
        content: data.reply 
      };
      
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: `${ui.error} (${error.message})` 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!botSettings.enabled) return null;

  return (
    <>
      {/* Proactive Notification Bubble */}
      <AnimatePresence>
        {showNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
            onClick={handleOpen}
            className="fixed bottom-[85px] md:bottom-[110px] right-4 md:right-8 bg-white rounded-3xl p-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.3)] border border-black/5 cursor-pointer max-w-[300px] z-[60] origin-bottom-right group"
            style={{ borderBottomRightRadius: '8px' }}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center text-white" style={{ backgroundColor: botColor }}>
                {botAvatar ? (
                  <img src={botAvatar} alt="Bot" className="w-full h-full object-cover" />
                ) : (
                  <MessageSquare className="w-5 h-5" />
                )}
              </div>
              <div className="pt-1 pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/40">{botName}</p>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-[pulse_2s_ease-in-out_infinite]" />
                </div>
                <p className="text-xs font-bold leading-relaxed text-black/80 group-hover:text-black/100 transition-opacity line-clamp-2">
                  {welcomeMsg}
                </p>
              </div>
            </div>
            {/* Close notification button */}
            <button 
              onClick={(e) => { e.stopPropagation(); setShowNotification(false); setHasOpened(true); }}
              className="absolute top-3 right-3 p-1.5 text-black/20 hover:text-black/100 hover:bg-black/5 rounded-full transition-all"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle */}
      {!hideFloatingButton && (
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleOpen}
          className={cn(
            "fixed bottom-4 right-4 md:bottom-8 md:right-8 w-14 h-14 md:w-16 md:h-16 rounded-full shadow-2xl flex items-center justify-center z-50 transition-all overflow-hidden",
            isOpen && "scale-0 opacity-0"
          )}
          style={{ backgroundColor: botColor, color: '#fff' }}
        >
          {botAvatar ? (
            <img src={botAvatar} alt="Bot" className="w-full h-full object-cover" />
          ) : (
            <MessageSquare className="w-8 h-8" />
          )}
        </motion.button>
      )}

      {/* Chat Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-[110px] right-4 md:bottom-8 md:right-8 w-[calc(100vw-32px)] md:w-[420px] h-[600px] max-h-[calc(100dvh-130px)] md:max-h-[85vh] bg-white border border-black/10 shadow-[0_32px_128px_-16px_rgba(0,0,0,0.2)] flex flex-col z-[1100] overflow-hidden"
            style={{ borderRadius: 'var(--radius-widget)' }}
          >
            {/* Header */}
            <div className="p-6 text-white flex items-center justify-between" style={{ backgroundColor: botColor }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md overflow-hidden">
                  {botAvatar ? (
                    <img src={botAvatar} alt="Bot" className="w-full h-full object-cover" />
                  ) : (
                    <Coffee className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h3 className="font-serif text-xl tracking-tight">{botName}</h3>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{ui.concierge}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-accent/10">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={cn("flex flex-col gap-2", msg.role === "user" ? "items-end" : "items-start")}
                >
                  <div className={cn(
                    "max-w-[85%] px-5 py-4 text-sm font-medium leading-relaxed",
                    msg.role === "assistant" 
                      ? "bg-white text-black shadow-sm" 
                      : "bg-secondary text-white"
                  )} style={{ borderRadius: '1.5rem 1.5rem 1.5rem 0' }}>
                    {msg.content}
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-40 px-1">
                    {msg.role === "assistant" ? botName : (activeLang === 'el' ? "ΕΣΕΙΣ" : "YOU")}
                  </span>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex flex-col items-start gap-2">
                  <div className="bg-white px-5 py-4 rounded-3xl shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 bg-white border-t border-black/5">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isLimitReached ? ui.limit : ui.placeholder}
                  disabled={isLimitReached}
                  className={cn(
                    "w-full bg-accent/20 border-0 rounded-full py-4 px-6 pr-14 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 transition-all text-slate-900 placeholder:text-slate-500",
                    isLimitReached && "opacity-50 cursor-not-allowed"
                  )}
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isTyping || isLimitReached}
                  className="absolute right-2 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-20 text-white"
                  style={{ backgroundColor: botColor }}
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4 opacity-30">
                <Sparkles className="w-3 h-3" />
                <span className="text-[8px] font-black uppercase tracking-[0.2em] uppercase">{getLocalized(config?.name) || "MasterTap"} Knowledge Base</span>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
