// // "use client"
// // import lighthouse from "@lighthouse-web3/sdk";
// // import type React from "react"

// // import { useState } from "react"
// // import { useAccount } from "wagmi"
// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Textarea } from "@/components/ui/textarea"
// // import { Card } from "@/components/ui/card"
// // import { Alert, AlertDescription } from "@/components/ui/alert"
// // import UploadForm from "@/components/upload-form"

// // export default function CreatePage() {
// //   const { address, isConnected } = useAccount()
// //   const [formData, setFormData] = useState({
// //     title: "",
// //     description: "",
// //     tags: "",
// //   })
// //   const [isSubmitting, setIsSubmitting] = useState(false)
// //   const [uploadedFile, setUploadedFile] = useState<File | null>(null)

// //   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
// //     const { name, value } = e.target
// //     setFormData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }))
// //   }

// //   const handleFileUpload = (file: File) => {
// //     setUploadedFile(file)
// //   }

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault()

// //     if (!isConnected) {
// //       alert("Please connect your wallet first")
// //       return
// //     }

// //     if (!uploadedFile) {
// //       alert("Please upload a file")
// //       return
// //     }

// //     if (!formData.title.trim()) {
// //       alert("Please enter a title")
// //       return
// //     }

// //     setIsSubmitting(true)

// //     try {
// //   const apiKey = process.env.NEXT_PUBLIC_LIGHTHOUSE_API_KEY;

// //   if (!apiKey) {
// //     throw new Error("Lighthouse API key missing. Check your .env.local file.");
// //   }

// //   console.log("Uploading to Lighthouse...");
// //   const output = await lighthouse.upload([uploadedFile], apiKey);

// //   console.log("Lighthouse upload response:", output);

// //   const fileHash = output.data.Hash;
// //   const fileURL = `https://gateway.lighthouse.storage/ipfs/${fileHash}`;

// //   alert(`✅ Uploaded successfully!\n\nView your file:\n${fileURL}`);

// //   // Reset form
// //   setFormData({ title: "", description: "", tags: "" });
// //   setUploadedFile(null);
// // } catch (error) {
// //   console.error("Upload failed:", error);
// //   alert("Upload failed. Please try again.");
// // } finally {
// //   setIsSubmitting(false);
// // }
// //   }

// //   return (
// //     <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-8 pb-16">
// //       <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
// //         {/* Header */}
// //         <div className="mb-8">
// //           <h1 className="text-4xl font-bold text-slate-50 mb-2">Create & Mint</h1>
// //           <p className="text-slate-400">Upload your content and mint your own DataCoin</p>
// //         </div>

// //         {/* Wallet Connection Alert */}
// //         {!isConnected && (
// //           <Alert className="mb-6 border-amber-500/50 bg-amber-500/10">
// //             <AlertDescription className="text-amber-200">
// //               Please connect your wallet to upload content and mint DataCoins.
// //             </AlertDescription>
// //           </Alert>
// //         )}

// //         {/* Main Form Card */}
// //         <Card className="backdrop-blur-md bg-white/5 border border-white/10 p-8">
// //           <form onSubmit={handleSubmit} className="space-y-6">
// //             {/* File Upload */}
// //             <div>
// //               <label className="block text-sm font-semibold text-slate-50 mb-3">Upload Content</label>
// //               <UploadForm onFileUpload={handleFileUpload} uploadedFile={uploadedFile} />
// //             </div>

// //             {/* Title */}
// //             <div>
// //               <label htmlFor="title" className="block text-sm font-semibold text-slate-50 mb-2">
// //                 Title
// //               </label>
// //               <Input
// //                 id="title"
// //                 name="title"
// //                 type="text"
// //                 placeholder="Enter content title"
// //                 value={formData.title}
// //                 onChange={handleInputChange}
// //                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
// //                 disabled={!isConnected}
// //               />
// //             </div>

// //             {/* Description */}
// //             <div>
// //               <label htmlFor="description" className="block text-sm font-semibold text-slate-50 mb-2">
// //                 Description
// //               </label>
// //               <Textarea
// //                 id="description"
// //                 name="description"
// //                 placeholder="Describe your content"
// //                 value={formData.description}
// //                 onChange={handleInputChange}
// //                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500 resize-none"
// //                 rows={4}
// //                 disabled={!isConnected}
// //               />
// //             </div>

// //             {/* Tags */}
// //             <div>
// //               <label htmlFor="tags" className="block text-sm font-semibold text-slate-50 mb-2">
// //                 Tags (comma-separated)
// //               </label>
// //               <Input
// //                 id="tags"
// //                 name="tags"
// //                 type="text"
// //                 placeholder="e.g., web3, tutorial, blockchain"
// //                 value={formData.tags}
// //                 onChange={handleInputChange}
// //                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
// //                 disabled={!isConnected}
// //               />
// //             </div>

// //             {/* Connected Address Display */}
// //             {isConnected && (
// //               <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg">
// //                 <p className="text-sm text-slate-400">Connected Wallet</p>
// //                 <p className="text-slate-50 font-mono text-sm mt-1">{address}</p>
// //               </div>
// //             )}

// //             {/* Submit Button */}
// //             <Button
// //               type="submit"
// //               disabled={!isConnected || isSubmitting}
// //               className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
// //             >
// //               {isSubmitting ? "Uploading..." : "Upload & Mint DataCoin"}
// //             </Button>
// //           </form>
// //         </Card>

// //         {/* Info Section */}
// //         <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
// //           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
// //             <h3 className="text-sm font-semibold text-slate-50 mb-2">Decentralized Storage</h3>
// //             <p className="text-xs text-slate-400">
// //               Your content is stored on Lighthouse, ensuring permanence and ownership.
// //             </p>
// //           </div>
// //           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
// //             <h3 className="text-sm font-semibold text-slate-50 mb-2">Own Your Data</h3>
// //             <p className="text-xs text-slate-400">
// //               Mint unique DataCoins that represent your content on the blockchain.
// //             </p>
// //           </div>
// //           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
// //             <h3 className="text-sm font-semibold text-slate-50 mb-2">Earn Rewards</h3>
// //             <p className="text-xs text-slate-400">Get rewarded as your content gains views and engagement.</p>
// //           </div>
// //         </div>
// //       </div>
// //     </main>
// //   )
// // }
// "use client"

// import type React from "react"
// import { useState } from "react"
// import { useAccount } from "wagmi"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Card } from "@/components/ui/card"
// import { Alert, AlertDescription } from "@/components/ui/alert"
// import UploadForm from "@/components/upload-form"

// export default function CreatePage() {
//   const { address, isConnected } = useAccount()
//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     tags: "",
//   })
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null)

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }))
//   }

//   const handleFileUpload = (file: File) => {
//     setUploadedFile(file)
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!isConnected) {
//       alert("Please connect your wallet first")
//       return
//     }

//     if (!uploadedFile) {
//       alert("Please upload a file")
//       return
//     }

//     if (!formData.title.trim()) {
//       alert("Please enter a title")
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const apiKey = process.env.NEXT_PUBLIC_LIGHTHOUSE_API_KEY;

//       if (!apiKey) {
//         throw new Error("Lighthouse API key missing. Check your .env.local file.");
//       }

//       console.log("Uploading to Lighthouse...");
//       console.log("File:", uploadedFile.name, uploadedFile.size, "bytes");

//       // Direct upload via Lighthouse API
//       const formDataUpload = new FormData();
//       formDataUpload.append('file', uploadedFile);

//       const uploadResponse = await fetch('https://node.lighthouse.storage/api/v0/add', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${apiKey}`
//         },
//         body: formDataUpload
//       });

//       if (!uploadResponse.ok) {
//         const errorData = await uploadResponse.json().catch(() => ({ error: uploadResponse.statusText }));
//         throw new Error(errorData.error || errorData.message || 'Upload failed');
//       }

//       const result = await uploadResponse.json();
//       console.log("Lighthouse upload response:", result);

//       const fileHash = result.Hash;
//       const fileURL = `https://gateway.lighthouse.storage/ipfs/${fileHash}`;

//       alert(`✅ Uploaded successfully!\n\nIPFS Hash: ${fileHash}\n\nView your file:\n${fileURL}`);

//       // Reset form
//       setFormData({ title: "", description: "", tags: "" });
//       setUploadedFile(null);
//     } catch (error: any) {
//       console.error("Upload failed:", error);
//       const errorMessage = error.message || "Please try again.";
      
//       if (errorMessage.includes("Trial expired") || errorMessage.includes("expired") || errorMessage.includes("quota")) {
//         alert(`⚠️ Your Lighthouse API key has expired or quota exceeded.\n\nPlease:\n1. Visit https://files.lighthouse.storage/\n2. Get a new free API key or add credits\n3. Update NEXT_PUBLIC_LIGHTHOUSE_API_KEY in .env.local\n4. Restart your dev server`);
//       } else {
//         alert(`Upload failed: ${errorMessage}`);
//       }
//     } finally {
//       setIsSubmitting(false);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-8 pb-16">
//       <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-slate-50 mb-2">Create & Mint</h1>
//           <p className="text-slate-400">Upload your content and mint your own DataCoin</p>
//         </div>

//         {/* Wallet Connection Alert */}
//         {!isConnected && (
//           <Alert className="mb-6 border-amber-500/50 bg-amber-500/10">
//             <AlertDescription className="text-amber-200">
//               Please connect your wallet to upload content and mint DataCoins.
//             </AlertDescription>
//           </Alert>
//         )}

//         {/* Main Form Card */}
//         <Card className="backdrop-blur-md bg-white/5 border border-white/10 p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* File Upload */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-50 mb-3">Upload Content</label>
//               <UploadForm onFileUpload={handleFileUpload} uploadedFile={uploadedFile} />
//             </div>

//             {/* Title */}
//             <div>
//               <label htmlFor="title" className="block text-sm font-semibold text-slate-50 mb-2">
//                 Title
//               </label>
//               <Input
//                 id="title"
//                 name="title"
//                 type="text"
//                 placeholder="Enter content title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
//                 disabled={!isConnected}
//               />
//             </div>

//             {/* Description */}
//             <div>
//               <label htmlFor="description" className="block text-sm font-semibold text-slate-50 mb-2">
//                 Description
//               </label>
//               <Textarea
//                 id="description"
//                 name="description"
//                 placeholder="Describe your content"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500 resize-none"
//                 rows={4}
//                 disabled={!isConnected}
//               />
//             </div>

//             {/* Tags */}
//             <div>
//               <label htmlFor="tags" className="block text-sm font-semibold text-slate-50 mb-2">
//                 Tags (comma-separated)
//               </label>
//               <Input
//                 id="tags"
//                 name="tags"
//                 type="text"
//                 placeholder="e.g., web3, tutorial, blockchain"
//                 value={formData.tags}
//                 onChange={handleInputChange}
//                 className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
//                 disabled={!isConnected}
//               />
//             </div>

//             {/* Connected Address Display */}
//             {isConnected && (
//               <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg">
//                 <p className="text-sm text-slate-400">Connected Wallet</p>
//                 <p className="text-slate-50 font-mono text-sm mt-1">{address}</p>
//               </div>
//             )}

//             {/* Submit Button */}
//             <Button
//               type="submit"
//               disabled={!isConnected || isSubmitting}
//               className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {isSubmitting ? "Uploading..." : "Upload & Mint DataCoin"}
//             </Button>
//           </form>
//         </Card>

//         {/* Info Section */}
//         <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
//             <h3 className="text-sm font-semibold text-slate-50 mb-2">Decentralized Storage</h3>
//             <p className="text-xs text-slate-400">
//               Your content is stored on Lighthouse, ensuring permanence and ownership.
//             </p>
//           </div>
//           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
//             <h3 className="text-sm font-semibold text-slate-50 mb-2">Own Your Data</h3>
//             <p className="text-xs text-slate-400">
//               Mint unique DataCoins that represent your content on the blockchain.
//             </p>
//           </div>
//           <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
//             <h3 className="text-sm font-semibold text-slate-50 mb-2">Earn Rewards</h3>
//             <p className="text-xs text-slate-400">Get rewarded as your content gains views and engagement.</p>
//           </div>
//         </div>
//       </div>
//     </main>
//   )
// }

"use client"

import lighthouse from "@lighthouse-web3/sdk";
import type React from "react"
import { useState } from "react"
import { useAccount } from "wagmi"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import UploadForm from "@/components/upload-form"

export default function CreatePage() {
  const { address, isConnected } = useAccount()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    tags: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected) {
      alert("Please connect your wallet first")
      return
    }

    if (!uploadedFile) {
      alert("Please upload a file")
      return
    }

    if (!formData.title.trim()) {
      alert("Please enter a title")
      return
    }

    setIsSubmitting(true)

    try {
      console.log("Uploading file:", uploadedFile.name, uploadedFile.size, "bytes");

      // ...existing code...
      // Upload via our API route
      const formDataUpload = new FormData();
      formDataUpload.append('file', uploadedFile);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload
      });

      const text = await uploadResponse.text();
      let result;
      try { result = JSON.parse(text); } catch { result = { raw: text }; }

      console.log('upload response status', uploadResponse.status, 'body', result);

      if (!uploadResponse.ok || !result.success) {
        throw new Error(result.error || JSON.stringify(result));
      }
      // ...existing code...
// ...existing code...
      console.log("Upload successful:", result);

      alert(`✅ Uploaded successfully!\n\nIPFS Hash: ${result.hash}\n\nView your file:\n${result.url}`);

      // Reset form
      setFormData({ title: "", description: "", tags: "" });
      setUploadedFile(null);
    } catch (error: any) {
      console.error("Upload failed:", error);
      const errorMessage = error.message || "Please try again.";
      
      if (errorMessage.includes("Trial expired") || errorMessage.includes("expired") || errorMessage.includes("quota")) {
        alert(`⚠️ Your Lighthouse API key has expired or quota exceeded.\n\nPlease:\n1. Visit https://files.lighthouse.storage/\n2. Get a new free API key or add credits\n3. Update NEXT_PUBLIC_LIGHTHOUSE_API_KEY in .env.local\n4. Restart your dev server`);
      } else {
        alert(`Upload failed: ${errorMessage}`);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-8 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-50 mb-2">Create & Mint</h1>
          <p className="text-slate-400">Upload your content and mint your own DataCoin</p>
        </div>

        {/* Wallet Connection Alert */}
        {!isConnected && (
          <Alert className="mb-6 border-amber-500/50 bg-amber-500/10">
            <AlertDescription className="text-amber-200">
              Please connect your wallet to upload content and mint DataCoins.
            </AlertDescription>
          </Alert>
        )}

        {/* Main Form Card */}
        <Card className="backdrop-blur-md bg-white/5 border border-white/10 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-slate-50 mb-3">Upload Content</label>
              <UploadForm onFileUpload={handleFileUpload} uploadedFile={uploadedFile} />
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-semibold text-slate-50 mb-2">
                Title
              </label>
              <Input
                id="title"
                name="title"
                type="text"
                placeholder="Enter content title"
                value={formData.title}
                onChange={handleInputChange}
                className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
                disabled={!isConnected}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-slate-50 mb-2">
                Description
              </label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe your content"
                value={formData.description}
                onChange={handleInputChange}
                className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500 resize-none"
                rows={4}
                disabled={!isConnected}
              />
            </div>

            {/* Tags */}
            <div>
              <label htmlFor="tags" className="block text-sm font-semibold text-slate-50 mb-2">
                Tags (comma-separated)
              </label>
              <Input
                id="tags"
                name="tags"
                type="text"
                placeholder="e.g., web3, tutorial, blockchain"
                value={formData.tags}
                onChange={handleInputChange}
                className="bg-slate-900/50 border-slate-700 text-slate-50 placeholder:text-slate-500"
                disabled={!isConnected}
              />
            </div>

            {/* Connected Address Display */}
            {isConnected && (
              <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg">
                <p className="text-sm text-slate-400">Connected Wallet</p>
                <p className="text-slate-50 font-mono text-sm mt-1">{address}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!isConnected || isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Uploading..." : "Upload & Mint DataCoin"}
            </Button>
          </form>
        </Card>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-50 mb-2">Decentralized Storage</h3>
            <p className="text-xs text-slate-400">
              Your content is stored on Lighthouse, ensuring permanence and ownership.
            </p>
          </div>
          <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-50 mb-2">Own Your Data</h3>
            <p className="text-xs text-slate-400">
              Mint unique DataCoins that represent your content on the blockchain.
            </p>
          </div>
          <div className="p-4 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg">
            <h3 className="text-sm font-semibold text-slate-50 mb-2">Earn Rewards</h3>
            <p className="text-xs text-slate-400">Get rewarded as your content gains views and engagement.</p>
          </div>
        </div>
      </div>
    </main>
  )
}