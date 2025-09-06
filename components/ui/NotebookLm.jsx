// "use client"
// import React, { useState, useRef, useEffect } from 'react';
// import { Upload, FileText, Database, MessageCircle, Send, X, Plus, File, Trash2, BookOpen, Globe, Link, Search, Save, Sparkles } from 'lucide-react';

// const DocMind = () => {
//   const [sources, setSources] = useState([]);
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       text: "Welcome to DocMind! ✨\n\nI'm your AI assistant, ready to help you synthesize information, analyze documents, and refine your ideas with precision.\n\nHow can I assist you today?",
//       sender: 'ai',
//       timestamp: new Date().toLocaleTimeString()
//     }
//   ]);
//   const [inputMessage, setInputMessage] = useState('');
//   const [pastedText, setPastedText] = useState('');
//   const [websiteUrl, setWebsiteUrl] = useState('https://example.com');
//   const [systemPrompt, setSystemPrompt] = useState('Define how the AI should behave, analyze documents, and respond to queries...');
//   const [showTextModal, setShowTextModal] = useState(false);
//   const [showUrlModal, setShowUrlModal] = useState(false);
//   const fileInputRef = useRef(null);
//   const messagesEndRef = useRef(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const handleFileUpload = (event) => {
//     const files = Array.from(event.target.files);
//     files.forEach(file => {
//       const newSource = {
//         id: Date.now() + Math.random(),
//         name: file.name,
//         type: file.type.includes('pdf') ? 'pdf' : file.type.includes('csv') ? 'csv' : 'file',
//         size: `${(file.size / 1024).toFixed(1)} KB`,
//         uploadedAt: new Date().toLocaleString()
//       };
//       setSources(prev => [...prev, newSource]);
//     });
//     event.target.value = '';
//   };

//   const handleTextSubmit = () => {
//     if (pastedText.trim()) {
//       const newSource = {
//         id: Date.now(),
//         name: `Text Document ${sources.filter(s => s.type === 'text').length + 1}`,
//         type: 'text',
//         content: pastedText,
//         size: `${pastedText.length} chars`,
//         uploadedAt: new Date().toLocaleString()
//       };
//       setSources(prev => [...prev, newSource]);
//       setPastedText('');
//       setShowTextModal(false);
//     }
//   };

//   const handleUrlSubmit = () => {
//     if (websiteUrl.trim()) {
//       try {
//         const urlObj = new URL(websiteUrl);
//         const newSource = {
//           id: Date.now(),
//           name: urlObj.hostname,
//           type: 'website',
//           url: websiteUrl,
//           size: 'Website',
//           uploadedAt: new Date().toLocaleString()
//         };
//         setSources(prev => [...prev, newSource]);
//         setShowUrlModal(false);
//       } catch (error) {
//         alert('Please enter a valid URL');
//       }
//     }
//   };

//   const removeSource = (id) => {
//     setSources(prev => prev.filter(source => source.id !== id));
//   };

//   const sendMessage = () => {
//     if (inputMessage.trim()) {
//       const userMessage = {
//         id: Date.now(),
//         text: inputMessage,
//         sender: 'user',
//         timestamp: new Date().toLocaleTimeString()
//       };
      
//       setMessages(prev => [...prev, userMessage]);
//       setInputMessage('');
      
//       // Simulate AI response
//       setTimeout(() => {
//         const aiMessage = {
//           id: Date.now() + 1,
//           text: `I understand your query. ${sources.length > 0 ? `Based on your ${sources.length} source${sources.length > 1 ? 's' : ''}, I can analyze and provide detailed insights.` : 'Upload some documents to enhance my analysis capabilities.'} Let me process this information and provide you with a comprehensive response.`,
//           sender: 'ai',
//           timestamp: new Date().toLocaleTimeString(),
//           sources: sources.slice(0, 2).map(s => s.name)
//         };
//         setMessages(prev => [...prev, aiMessage]);
//       }, 1000);
//     }
//   };

//   const getSourceIcon = (type) => {
//     switch (type) {
//       case 'pdf': return <FileText className="w-4 h-4 text-red-400" />;
//       case 'csv': return <Database className="w-4 h-4 text-green-400" />;
//       case 'text': return <BookOpen className="w-4 h-4 text-blue-400" />;
//       case 'website': return <Globe className="w-4 h-4 text-purple-400" />;
//       default: return <File className="w-4 h-4 text-gray-400" />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white">
//       <div className="flex h-screen">
//         {/* Left Sidebar - Configuration */}
//         <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col">
//           {/* Header */}
//           <div className="p-6 border-b border-gray-700">
//             <div className="flex items-center gap-3 mb-6">
//               <div className="text-2xl font-bold">
//                 <span className="text-white">Doc</span>
//                 <span className="text-red-500">Mind</span>
//               </div>
//             </div>
//             <p className="text-gray-400 text-sm">AI-Powered Document Intelligence</p>
//           </div>

//           {/* System Configuration */}
//           <div className="p-6 border-b border-gray-700">
//             <div className="flex items-center gap-2 mb-4">
//               <div className="w-2 h-2 bg-red-500 rounded-full"></div>
//               <h3 className="text-red-500 font-semibold">System Configuration</h3>
//             </div>
            
//             <div className="mb-4">
//               <label className="text-gray-300 text-sm mb-2 block">System Prompt & AI Behavior</label>
//               <textarea
//                 value={systemPrompt}
//                 onChange={(e) => setSystemPrompt(e.target.value)}
//                 className="w-full h-24 p-3 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                 placeholder="Define how the AI should behave..."
//               />
//             </div>
            
//             <button className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors font-medium">
//               Save
//             </button>
//           </div>

//           {/* Website Analysis */}
//           <div className="p-6 border-b border-gray-700">
//             <div className="flex items-center gap-2 mb-4">
//               <div className="w-2 h-2 bg-red-500 rounded-full"></div>
//               <h3 className="text-red-500 font-semibold">Website Analysis</h3>
//             </div>
            
//             <div className="mb-4">
//               <label className="text-gray-300 text-sm mb-2 block">Add Website URL</label>
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   value={websiteUrl}
//                   onChange={(e) => setWebsiteUrl(e.target.value)}
//                   className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
//                   placeholder="https://example.com"
//                 />
//                 <button
//                   onClick={handleUrlSubmit}
//                   className="p-3 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded-lg transition-colors"
//                 >
//                   <Search className="w-4 h-4 text-gray-300" />
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Data Section */}
//           <div className="flex-1 p-6">
//             <div className="flex items-center justify-between mb-6">
//               <div className="flex items-center gap-2">
//                 <Database className="w-4 h-4 text-gray-300" />
//                 <span className="text-gray-300 font-medium">Data</span>
//               </div>
//             </div>

//             <button
//               onClick={() => fileInputRef.current?.click()}
//               className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
//             >
//               <Upload className="w-4 h-4" />
//               Upload Documents
//             </button>

//             {sources.length > 0 && (
//               <div className="mt-6 space-y-3">
//                 <h4 className="text-gray-300 font-medium text-sm">Uploaded Sources</h4>
//                 {sources.map((source) => (
//                   <div key={source.id} className="bg-gray-700 rounded-lg p-3 hover:bg-gray-600 transition-colors group">
//                     <div className="flex items-start justify-between">
//                       <div className="flex items-start gap-2 flex-1">
//                         {getSourceIcon(source.type)}
//                         <div className="flex-1 min-w-0">
//                           <h5 className="font-medium text-white text-sm truncate">{source.name}</h5>
//                           <p className="text-xs text-gray-400 mt-1">{source.size}</p>
//                         </div>
//                       </div>
//                       <button
//                         onClick={() => removeSource(source.id)}
//                         className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-400 transition-all"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Main Chat Area */}
//         <div className="flex-1 flex flex-col">
//           {/* Chat Header */}
//           <div className="bg-gray-800 border-b border-gray-700 px-8 py-6">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
//                   <span className="text-white font-bold text-lg">D</span>
//                 </div>
//                 <div>
//                   <div className="flex items-center gap-2">
//                     <h2 className="text-xl font-bold text-white">Conversation</h2>
//                     <Sparkles className="w-5 h-5 text-yellow-400" />
//                   </div>
//                   <div className="flex items-center gap-2 mt-1">
//                     <span className="text-gray-400 text-sm">DocMind AI Assistant</span>
//                     <div className="w-2 h-2 bg-green-400 rounded-full"></div>
//                     <span className="text-green-400 text-sm">Online</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           {/* Chat Messages */}
//           <div className="flex-1 overflow-y-auto p-8">
//             <div className="max-w-4xl mx-auto space-y-6">
//               {messages.map((message) => (
//                 <div key={message.id} className={`flex items-start gap-4 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
//                   <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
//                     message.sender === 'user' 
//                       ? 'bg-blue-500' 
//                       : 'bg-red-500'
//                   }`}>
//                     {message.sender === 'user' ? (
//                       <span className="text-white font-medium text-sm">U</span>
//                     ) : (
//                       <div className="w-2 h-2 bg-green-400 rounded-full"></div>
//                     )}
//                   </div>
//                   <div className={`max-w-[70%] ${message.sender === 'user' ? 'text-right' : ''}`}>
//                     <div className={`rounded-2xl px-6 py-4 ${
//                       message.sender === 'user' 
//                         ? 'bg-blue-600 text-white' 
//                         : 'bg-gray-800 text-white border border-gray-700'
//                     }`}>
//                       <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
//                       {message.sources && (
//                         <div className="mt-3 pt-3 border-t border-gray-600 border-opacity-50">
//                           <div className="text-xs text-gray-300">Referenced sources:</div>
//                           <div className="text-xs text-gray-400 mt-1">{message.sources.join(', ')}</div>
//                         </div>
//                       )}
//                     </div>
//                     <div className="text-xs text-gray-500 mt-2">
//                       {message.timestamp}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//               <div ref={messagesEndRef} />
//             </div>
//           </div>
          
//           {/* Chat Input */}
//           <div className="bg-gray-800 border-t border-gray-700 p-8">
//             <div className="max-w-4xl mx-auto">
//               <div className="flex gap-4 items-end">
//                 <div className="flex-1 relative">
//                   <input
//                     type="text"
//                     value={inputMessage}
//                     onChange={(e) => setInputMessage(e.target.value)}
//                     placeholder="Type your message here..."
//                     className="w-full px-6 py-4 bg-gray-700 border border-gray-600 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
//                     onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
//                   />
//                 </div>
//                 <button
//                   onClick={sendMessage}
//                   disabled={!inputMessage.trim()}
//                   className="w-12 h-12 bg-red-500 hover:bg-red-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-full transition-colors flex items-center justify-center"
//                 >
//                   <Send className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Hidden file input */}
//       <input
//         ref={fileInputRef}
//         type="file"
//         multiple
//         accept=".pdf,.csv,.txt,.docx,.xlsx"
//         onChange={handleFileUpload}
//         className="hidden"
//       />

//       {/* Text Modal */}
//       {showTextModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
//           <div className="bg-gray-800 rounded-xl max-w-2xl w-full max-h-[80vh] flex flex-col border border-gray-700">
//             <div className="p-6 border-b border-gray-700 flex items-center justify-between">
//               <h3 className="text-lg font-semibold text-white">Add Text Content</h3>
//               <button
//                 onClick={() => setShowTextModal(false)}
//                 className="text-gray-400 hover:text-white"
//               >
//                 <X className="w-6 h-6" />
//               </button>
//             </div>
//             <div className="p-6 flex-1">
//               <textarea
//                 value={pastedText}
//                 onChange={(e) => setPastedText(e.target.value)}
//                 placeholder="Paste your text content here..."
//                 className="w-full h-64 p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
//               />
//             </div>
//             <div className="p-6 border-t border-gray-700 flex justify-end gap-3">
//               <button
//                 onClick={() => setShowTextModal(false)}
//                 className="px-4 py-2 text-gray-400 hover:text-white font-medium"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleTextSubmit}
//                 disabled={!pastedText.trim()}
//                 className="px-6 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
//               >
//                 Add Source
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DocMind;




// "use client"
// import { motion } from 'framer-motion';
// import { BookOpen, Database, MessageCircle, Link } from 'lucide-react';
// import { useRouter } from 'next/navigation';

// export default function LandingPage() {
//     const router = useRouter()
//   return (
//     <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-6 py-24">
      
//       {/* Hero Section */}
//       <motion.section 
//         initial={{ opacity: 0, y: 30 }} 
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="text-center max-w-3xl"
//       >
//         <h1 className="text-5xl font-bold mb-6">NotebookLM</h1>
//         <p className="text-lg mb-8 text-gray-400">
//           AI-powered document intelligence for researchers and creators.
//           Organize, link, and explore your knowledge seamlessly.
//         </p>
//         <button onClick={() => router.push('/chat')} className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-4 rounded-lg transition">
//           Get Started
//         </button>
//       </motion.section>
      
//       {/* Features Section */}
//       <motion.section 
//         initial={{ opacity: 0 }} 
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.8, duration: 0.8 }}
//         className="mt-24 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-10"
//       >
//         {[
//           { icon: <BookOpen className="w-8 h-8 text-red-500" />, title: "Organize & Annotate", desc: "Centralize your documents and notes for easy access and review." },
//           { icon: <Database className="w-8 h-8 text-red-500" />, title: "Source Linking", desc: "Automatically link citations and relevant sources as you write." },
//           { icon: <MessageCircle className="w-8 h-8 text-red-500" />, title: "AI-Powered Chat", desc: "Discuss your ideas with an intelligent assistant in real-time." },
//         ].map(({ icon, title, desc }) => (
//           <div key={title} className="bg-gray-800 p-8 rounded-xl shadow-lg text-center">
//             <div className="flex justify-center mb-4">{icon}</div>
//             <h3 className="text-xl font-semibold mb-2">{title}</h3>
//             <p className="text-gray-400 text-sm">{desc}</p>
//           </div>
//         ))}
//       </motion.section>
//     </main>
//   );
// }










"use client"

import React, { useState, useEffect } from 'react';
import { Upload, Link, Type, MessageCircle, ArrowRight, Play, CheckCircle, FileText, Globe, PenTool, Sparkles } from 'lucide-react';

export default function NotebookLMLanding() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  
  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % 3);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { icon: <Upload className="w-8 h-8" />, title: "Upload", desc: "PDF files, paste links, or add text" },
    { icon: <MessageCircle className="w-8 h-8" />, title: "Ask", desc: "Questions about your content" },
    { icon: <Sparkles className="w-8 h-8" />, title: "Get Answers", desc: "Intelligent AI responses instantly" }
  ];

  const features = [
    { 
      icon: <FileText className="w-12 h-12 text-blue-400" />, 
      title: "PDF Upload", 
      desc: "Upload any PDF document and let AI read and understand its contents",
      example: "Research papers, books, reports, manuals"
    },
    { 
      icon: <Globe className="w-12 h-12 text-green-400" />, 
      title: "Link Addition", 
      desc: "Add any web link and AI will extract and analyze the content",
      example: "Articles, blogs, documentation, news"
    },
    { 
      icon: <PenTool className="w-12 h-12 text-purple-400" />, 
      title: "Text Input", 
      desc: "Paste any text content directly for instant AI analysis",
      example: "Notes, emails, transcripts, essays"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            NotebookLM
          </span>
        </div>
        
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105">
          Try Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-8 py-24 text-center max-w-6xl mx-auto">
        <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="inline-flex items-center bg-white/10 backdrop-blur-lg rounded-full px-6 py-3 mb-8 border border-white/20">
            <Sparkles className="w-5 h-5 text-yellow-400 mr-2" />
            <span className="text-sm font-medium">AI-Powered Document Intelligence</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            Upload, Ask,
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Get Answers
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Upload PDFs, add web links, or paste text content. Ask any questions about your documents and get intelligent AI-powered answers instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button 
              onClick={() => window.location.href = '/chat'}
              className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-10 py-4 rounded-full transition-all transform hover:scale-105 flex items-center shadow-2xl text-lg"
            >
              Start Chatting Now
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 text-white font-semibold px-10 py-4 rounded-full transition-all flex items-center text-lg">
              <Play className="w-5 h-5 mr-3" />
              Watch Demo
            </button>
          </div>

          {/* How it Works Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={i} className={`relative ${i === currentStep ? 'scale-110' : 'scale-100'} transition-all duration-500`}>
                <div className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border ${i === currentStep ? 'border-blue-400/50 bg-blue-900/20' : 'border-white/10'} transition-all duration-500`}>
                  <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${i === currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-white/10'} transition-all duration-500`}>
                      {step.icon}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-center mb-2">{i + 1}</div>
                  <h3 className="text-xl font-semibold mb-3 text-center">{step.title}</h3>
                  <p className="text-gray-400 text-center">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-gray-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-8 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Multiple Ways to 
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Add Content</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Upload documents, paste links, or add text - then ask questions about anything
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="group bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/10 hover:border-blue-400/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-white/10 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center group-hover:text-blue-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-center mb-6 group-hover:text-gray-300 transition-colors leading-relaxed">
                {feature.desc}
              </p>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-sm text-gray-500 mb-2">Examples:</p>
                <p className="text-sm text-blue-300">{feature.example}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Section */}
      <section className="relative z-10 px-8 py-24 max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 backdrop-blur-lg rounded-3xl p-12 border border-white/10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              See It In
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Action</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Upload your content and start asking questions immediately
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-white/10 rounded-2xl p-6 border border-white/10">
                <h4 className="font-semibold mb-3 text-blue-300">Example Questions You Can Ask:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start"><span className="text-blue-400 mr-2">•</span> "What is the main conclusion of this research paper?"</li>
                  <li className="flex items-start"><span className="text-blue-400 mr-2">•</span> "Summarize the key points from this article"</li>
                  <li className="flex items-start"><span className="text-blue-400 mr-2">•</span> "Find all mentions of [specific topic]"</li>
                  <li className="flex items-start"><span className="text-blue-400 mr-2">•</span> "Compare different viewpoints in this document"</li>
                </ul>
              </div>
              <div className="flex space-x-4">
                <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
                <div>
                  <p className="text-white font-semibold">Instant Responses</p>
                  <p className="text-gray-400 text-sm">Get answers in seconds, not minutes</p>
                </div>
              </div>
            </div>
            
            <div className="bg-black/20 rounded-2xl p-8 border border-white/10">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl mb-4">
                <p className="font-semibold">Ready to try?</p>
                <p className="text-sm opacity-90">Upload your first document and start chatting!</p>
              </div>
              <button 
                onClick={() => window.location.href = '/chat'}
                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105"
              >
                Go to Chat →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-8 py-24 text-center max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 backdrop-blur-lg rounded-3xl p-12 border border-white/10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Asking Questions
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Your Documents
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Upload PDFs, paste links, add text content and get instant AI-powered answers to any questions.
          </p>
          <button 
            onClick={() => window.location.href = '/chat'}
            className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-12 py-5 rounded-full transition-all transform hover:scale-105 flex items-center mx-auto shadow-2xl text-xl"
          >
            Try NotebookLM Now
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-12 border-t border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              NotebookLM
            </span>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Transform your documents into conversations. Upload, ask questions, get intelligent answers powered by AI.
          </p>
        </div>
      </footer>
    </div>
  );
}