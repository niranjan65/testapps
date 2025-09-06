'use client'

import React, { useState, useRef } from 'react'
import { 
  FileText, 
  Globe, 
  Upload, 
  Type, 
  Send, 
  X,
  File,
  Link,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles
} from 'lucide-react'

interface SidebarProps {
  onTextSubmit?: (text: string) => void
  onUrlSubmit?: (url: string) => void
  onFileSubmit?: (file: File) => void
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onTextSubmit, 
  onUrlSubmit, 
  onFileSubmit 
}) => {
  const [activeTab, setActiveTab] = useState<'text' | 'url' | 'file'>('text')
  const [textInput, setTextInput] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' })
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const tabs = [
    { id: 'text', label: 'Text Input', icon: Type, color: 'from-blue-500 to-blue-600' },
    { id: 'url', label: 'Website URL', icon: Globe, color: 'from-green-500 to-green-600' },
    { id: 'file', label: 'Upload PDF', icon: Upload, color: 'from-purple-500 to-purple-600' }
  ]

  const handleSubmit = async () => {
    setIsProcessing(true)
    setStatus({ type: null, message: '' })

    const formData = new FormData();
  formData.append('file', selectedFile);

    let res = await fetch('/api/index', {
        method: "POST",
        
        body: formData
    })

    const data = await res.json()

    console.log(data)

    // try {
    //   if (activeTab === 'text' && textInput.trim()) {
    //     await onTextSubmit?.(textInput)
    //     setTextInput('')
    //     setStatus({ type: 'success', message: 'Text processed successfully!' })
    //   } else if (activeTab === 'url' && urlInput.trim()) {
    //     await onUrlSubmit?.(urlInput)
    //     setUrlInput('')
    //     console.log("url", urlInput)
    //     setStatus({ type: 'success', message: 'URL processed successfully!' })
    //   } else if (activeTab === 'file' && selectedFile) {
    //     await onFileSubmit?.(selectedFile)
    //     console.log("submitted file", selectedFile)
    //     setSelectedFile(null)
    //     if (fileInputRef.current) fileInputRef.current.value = ''
    //     setStatus({ type: 'success', message: 'File processed successfully!' })
    //   }
    // } catch (error) {
    //   setStatus({ type: 'error', message: 'Processing failed. Please try again.' })
    // } finally {
    //   setIsProcessing(false)
    //   setTimeout(() => setStatus({ type: null, message: '' }), 3000)
    // }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file)
    } else {
      setStatus({ type: 'error', message: 'Please select a valid PDF file.' })
      setTimeout(() => setStatus({ type: null, message: '' }), 3000)
    }
  }

  const clearFile = () => {
    setSelectedFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const isSubmitDisabled = () => {
    if (isProcessing) return true
    if (activeTab === 'text') return !textInput.trim()
    if (activeTab === 'url') return !urlInput.trim()
    if (activeTab === 'file') return !selectedFile
    return true
  }

  return (
    <div className="w-1/3 bg-gradient-to-b from-black via-gray-950 to-black min-h-screen border-r border-red-900/20 backdrop-blur-xl relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.1)_0%,transparent_50%)] pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-10 w-24 h-24 bg-red-600/10 rounded-full blur-2xl animate-pulse delay-1000"></div>

      {/* Header */}
      <div className="relative p-6 border-b border-red-900/20">
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl opacity-75 blur-sm"></div>
            <div className="relative w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-500/30">
              <FileText className="w-6 h-6 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              Content Input
            </h2>
            <p className="text-sm text-gray-400 flex items-center space-x-2">
              <Sparkles className="w-3 h-3 text-red-400" />
              <span>Choose your input method</span>
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="relative p-6 space-y-3">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full group relative overflow-hidden rounded-2xl transition-all duration-500 ${
                isActive 
                  ? 'scale-105 shadow-2xl' 
                  : 'hover:scale-102 hover:shadow-xl'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${tab.color} opacity-${isActive ? '20' : '0'} group-hover:opacity-15 transition-all duration-500 blur-sm`}></div>
              
              <div className={`relative backdrop-blur-xl border transition-all duration-500 rounded-2xl p-4 ${
                isActive 
                  ? `bg-gradient-to-r ${tab.color}/10 border-${tab.color.split('-')[1]}-500/30 shadow-${tab.color.split('-')[1]}-500/20` 
                  : 'bg-gray-900/40 border-gray-700/30 hover:border-gray-600/40 hover:bg-gray-900/60'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`relative p-3 rounded-xl transition-all duration-500 ${
                    isActive 
                      ? `bg-gradient-to-br ${tab.color} shadow-lg` 
                      : 'bg-gray-800/50 group-hover:bg-gray-700/60'
                  }`}>
                    <Icon className={`w-5 h-5 transition-all duration-500 ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                    }`} />
                  </div>
                  <div className="text-left">
                    <h3 className={`font-semibold transition-all duration-500 ${
                      isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'
                    }`}>
                      {tab.label}
                    </h3>
                    <p className={`text-sm transition-all duration-500 ${
                      isActive ? 'text-gray-300' : 'text-gray-500 group-hover:text-gray-400'
                    }`}>
                      {tab.id === 'text' && 'Paste or type your content'}
                      {tab.id === 'url' && 'Enter a website URL'}
                      {tab.id === 'file' && 'Upload PDF documents'}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Content Area */}
      <div className="relative flex-1 p-6">
        {/* Text Input Tab */}
        {activeTab === 'text' && (
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Paste your text here or start typing..."
                className="relative w-full h-64 bg-gradient-to-br from-gray-900/60 via-black/80 to-gray-900/60 border border-gray-700/30 rounded-2xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:shadow-2xl focus:shadow-blue-500/10 transition-all duration-500 resize-none backdrop-blur-xl"
                disabled={isProcessing}
              />
            </div>
          </div>
        )}

        {/* URL Input Tab */}
        {activeTab === 'url' && (
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="relative flex items-center space-x-3 bg-gradient-to-br from-gray-900/60 via-black/80 to-gray-900/60 border border-gray-700/30 rounded-2xl p-4 backdrop-blur-xl focus-within:border-green-500/50 focus-within:shadow-2xl focus-within:shadow-green-500/10 transition-all duration-500">
                <Link className="w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com"
                  className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                  disabled={isProcessing}
                />
              </div>
            </div>
            <div className="text-sm text-gray-400 space-y-1">
              <p>• Enter a complete URL starting with http:// or https://</p>
              <p>• The content will be extracted and analyzed</p>
            </div>
          </div>
        )}

        {/* File Upload Tab */}
        {activeTab === 'file' && (
          <div className="space-y-4">
            <div className="relative group">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="hidden"
                disabled={isProcessing}
              />
              
              {!selectedFile ? (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isProcessing}
                  className="w-full relative overflow-hidden group/upload"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/60 via-black/80 to-gray-900/60 border-2 border-dashed border-gray-700/50 rounded-2xl p-8 backdrop-blur-xl hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="relative p-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-2xl">
                        <Upload className="w-8 h-8 text-purple-400" />
                      </div>
                      <div className="text-center">
                        <h3 className="text-white font-semibold">Upload PDF File</h3>
                        <p className="text-gray-400 text-sm mt-1">Click to browse or drag & drop</p>
                      </div>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="relative group/file bg-gradient-to-br from-gray-900/60 via-black/80 to-gray-900/60 border border-purple-500/30 rounded-2xl p-4 backdrop-blur-xl">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
                      <File className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium truncate">{selectedFile.name}</h4>
                      <p className="text-gray-400 text-sm">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                      onClick={clearFile}
                      className="p-2 text-gray-400 hover:text-white hover:bg-red-500/20 rounded-lg transition-all duration-300"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="text-sm text-gray-400 space-y-1">
              <p>• Only PDF files are supported</p>
              <p>• Maximum file size: 10MB</p>
              <p>• Text will be extracted for analysis</p>
            </div>
          </div>
        )}

        {/* Status Message */}
        {status.type && (
          <div className={`flex items-center space-x-3 p-4 rounded-2xl backdrop-blur-xl transition-all duration-500 ${
            status.type === 'success' 
              ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
              : 'bg-red-500/10 border border-red-500/30 text-red-400'
          }`}>
            {status.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span className="text-sm font-medium">{status.message}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="mt-8">
          <button
            onClick={handleSubmit}
            disabled={isSubmitDisabled()}
            className="w-full relative group/submit bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-700 disabled:to-gray-800 text-white p-4 rounded-2xl transition-all duration-500 flex items-center justify-center space-x-3 shadow-2xl shadow-red-500/30 hover:shadow-red-500/50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 opacity-0 group-hover/submit:opacity-100 transition-opacity duration-500"></div>
            
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-semibold">Processing...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5 group-hover/submit:rotate-12 transition-transform duration-300" />
                <span className="font-semibold">
                  {activeTab === 'text' && 'Process Text'}
                  {activeTab === 'url' && 'Fetch Content'}
                  {activeTab === 'file' && 'Upload & Analyze'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      <style jsx>{`
        .scale-102 { transform: scale(1.02); }
      `}</style>
    </div>
  )
}

export default Sidebar