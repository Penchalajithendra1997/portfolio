import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChat, HiX, HiPaperAirplane, HiChip } from 'react-icons/hi';
import './AIChatbot.css';

const botResponses = {
  hello: "Hey there! 👋 I'm Jithendra's AI assistant. I can tell you about his skills, experience, or projects. What would you like to know?",
  hi: "Hello! 👋 Welcome! Ask me about Jithendra's work in AI automation, his experience, or his skills.",
  skills: "Jithendra specializes in: 🤖 AI Workflow Automation, 🔗 API Integration, 🧠 LLM Integration, 🐍 Python, 📊 Salesforce CRM, and 💬 Client Communication. He's always learning more!",
  experience: "Jithendra has 4+ years of professional experience:\n\n🔹 Currently an AI Automations Engineer Intern at Hiremystudios\n🔹 Previously Sr. Resume Marketing Consultant at Y-Axis Solutions\n🔹 Before that, Sr. Bench Sales Recruiter at KSquare",
  projects: "His flagship project is an AI Resume Analyzer & Job Matcher — using LLMs to parse resumes and match candidates to jobs via API integrations. He's also working on a Smart Workflow Orchestrator! 🚀",
  contact: "You can reach Jithendra at:\n📧 penchalajithendra1997@gmail.com\n💼 LinkedIn: jithendra-yegnam\n\nOr use the contact form on this page!",
  default: "Great question! I'm a simple demo bot, but feel free to ask about Jithendra's **skills**, **experience**, **projects**, or **contact** info. For anything else, reach out directly! 😊",
};

function getBotResponse(input) {
  const lower = input.toLowerCase().trim();
  for (const key of Object.keys(botResponses)) {
    if (key !== 'default' && lower.includes(key)) {
      return botResponses[key];
    }
  }
  if (lower.includes('work') || lower.includes('what do')) return botResponses.skills;
  if (lower.includes('hire') || lower.includes('job')) return botResponses.experience;
  if (lower.includes('email') || lower.includes('reach')) return botResponses.contact;
  return botResponses.default;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hi! 👋 I'm Jithendra's AI assistant. Ask me anything about his skills, experience, or projects!" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { type: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(userMsg);
      setMessages((prev) => [...prev, { type: 'bot', text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Toggle */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        aria-label="Toggle AI Chatbot"
      >
        {isOpen ? <HiX size={24} /> : <HiChat size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot glass-card"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="chatbot__header">
              <div className="chatbot__header-info">
                <div className="chatbot__avatar">
                  <HiChip size={20} />
                </div>
                <div>
                  <h4>JY AI Assistant</h4>
                  <span className="chatbot__status">
                    <span className="chatbot__status-dot" />
                    Online
                  </span>
                </div>
              </div>
              <button className="chatbot__close" onClick={() => setIsOpen(false)}>
                <HiX size={18} />
              </button>
            </div>

            <div className="chatbot__messages">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`chatbot__msg chatbot__msg--${msg.type}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.text}
                </motion.div>
              ))}
              {isTyping && (
                <div className="chatbot__msg chatbot__msg--bot chatbot__typing">
                  <span /><span /><span />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot__input-area">
              <input
                type="text"
                className="chatbot__input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about skills, experience..."
              />
              <button className="chatbot__send" onClick={handleSend} disabled={!input.trim()}>
                <HiPaperAirplane size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
