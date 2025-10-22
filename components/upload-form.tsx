"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface UploadFormProps {
  onFileUpload: (file: File) => void
  uploadedFile: File | null
}

export default function UploadForm({ onFileUpload, uploadedFile }: UploadFormProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (isValidFile(file)) {
        onFileUpload(file)
      } else {
        alert("Please upload a valid video or image file")
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      const file = files[0]
      if (isValidFile(file)) {
        onFileUpload(file)
      } else {
        alert("Please upload a valid video or image file")
      }
    }
  }

  const isValidFile = (file: File) => {
    const validTypes = ["video/mp4", "video/webm", "image/jpeg", "image/png", "image/gif"]
    return validTypes.includes(file.type) && file.size <= 100 * 1024 * 1024 // 100MB limit
  }

  const handleRemoveFile = () => {
    onFileUpload(null as any)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i]
  }

  return (
    <div>
      {!uploadedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
            isDragging ? "border-cyan-500 bg-cyan-500/10" : "border-slate-600 bg-slate-900/30 hover:border-slate-500"
          }`}
        >
          <Upload className="w-12 h-12 mx-auto mb-3 text-slate-400" />
          <p className="text-slate-50 font-semibold mb-1">Drag and drop your file here</p>
          <p className="text-slate-400 text-sm mb-4">or click to browse</p>
          <p className="text-slate-500 text-xs mb-4">Supported: MP4, WebM, JPEG, PNG, GIF (Max 100MB)</p>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileSelect}
            accept="video/mp4,video/webm,image/jpeg,image/png,image/gif"
            className="hidden"
          />
          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Select File
          </Button>
        </div>
      ) : (
        <div className="border border-slate-600 rounded-lg p-6 bg-slate-900/30">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
              <div>
                <p className="text-slate-50 font-semibold">{uploadedFile.name}</p>
                <p className="text-slate-400 text-sm">{formatFileSize(uploadedFile.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRemoveFile}
              className="text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
