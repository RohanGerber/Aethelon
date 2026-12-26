import { useState, useRef, type FormEvent, type ChangeEvent, type DragEvent } from "react"
import { Truck, RotateCcw, Upload, FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

const returnReasons = [
  "Size / Fit Issue",
  "Changed Mind",
  "Damaged / Defective",
  "Wrong Item Received",
  "Other",
]

const MAX_RECEIPT_FILE_BYTES = 5 * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "application/pdf",
])

interface UploadedReceiptFile {
  name: string
  type: string
  size: number
  dataBase64: string
  previewUrl?: string
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export default function ShippingReturns() {
  const [returnForm, setReturnForm] = useState({
    fullName: "",
    email: "",
    itemPurchased: "",
    reason: returnReasons[0],
    notes: "",
  })
  const [receiptFile, setReceiptFile] = useState<UploadedReceiptFile | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const processSelectedFile = (file: File) => {
    const normalizedType = file.type.toLowerCase()
    const lowerName = file.name.toLowerCase()
    const hasAllowedExt =
      lowerName.endsWith(".png") ||
      lowerName.endsWith(".jpg") ||
      lowerName.endsWith(".jpeg") ||
      lowerName.endsWith(".webp") ||
      lowerName.endsWith(".gif") ||
      lowerName.endsWith(".pdf")

    if (!ALLOWED_MIME_TYPES.has(normalizedType) && !(normalizedType === "" && hasAllowedExt)) {
      toast.error("Please upload a PNG, JPG, WEBP, GIF, or PDF file.")
      return
    }

    if (file.size <= 0 || file.size > MAX_RECEIPT_FILE_BYTES) {
      toast.error("Receipt file must be under 5 MB.")
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : ""
      const base64Part = result.includes(",") ? result.split(",")[1] : result
      if (!base64Part) {
        toast.error("Could not read the uploaded file. Please try again.")
        return
      }
      const isImage =
        normalizedType.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif)$/i.test(file.name)

      const inferredType =
        normalizedType === "image/jpg"
          ? "image/jpeg"
          : normalizedType ||
            (lowerName.endsWith(".png")
              ? "image/png"
              : lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")
              ? "image/jpeg"
              : lowerName.endsWith(".webp")
              ? "image/webp"
              : lowerName.endsWith(".gif")
              ? "image/gif"
              : lowerName.endsWith(".pdf")
              ? "application/pdf"
              : "application/octet-stream")

      setReceiptFile({
        name: file.name,
        type: inferredType,
        size: file.size,
        dataBase64: base64Part,
        previewUrl: isImage ? result : undefined,
      })
    }
    reader.onerror = () => {
      toast.error("Could not read the selected file.")
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ""
    if (file) {
      processSelectedFile(file)
    }
  }

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
    setIsDragging(false)
  }

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      processSelectedFile(file)
    }
  }

  const clearSelectedFile = () => {
    setReceiptFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleReturnSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (
      !returnForm.fullName.trim() ||
      !returnForm.email.trim() ||
      !returnForm.itemPurchased.trim() ||
      !receiptFile
    ) {
      toast.error("Please fill out your details and upload your digital receipt file.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/returns/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: returnForm.fullName.trim(),
          email: returnForm.email.trim(),
          itemPurchased: returnForm.itemPurchased.trim(),
          reason: returnForm.reason,
          receiptFile: {
            name: receiptFile.name,
            type: receiptFile.type,
            dataBase64: receiptFile.dataBase64,
          },
          notes: returnForm.notes.trim(),
        }),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to send return request.")
      }

      toast.success("Return request sent to gerberrohan@gmail.com! We will follow up via email.")
      setReturnForm({
        fullName: "",
        email: "",
        itemPurchased: "",
        reason: returnReasons[0],
        notes: "",
      })
      clearSelectedFile()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to submit return request. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400 mb-4">
              Client Care
            </p>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">Shipping & Returns</h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
              Clear delivery instructions and hassle-free returns for every Aethelon piece.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-12">
            <section className="border border-gray-200 p-5 sm:p-8 md:p-12 space-y-6">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-black shrink-0" />
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold">
                  Shipping & W-O Delivery
                </h2>
              </div>
              <div className="space-y-4 text-gray-600 font-light leading-relaxed">
                <p>
                  Checkout includes flat <strong className="font-semibold text-black">$1 CAD</strong> shipping for local W-O handoff. Standard shipping outside W-O is <strong className="font-semibold text-black">$10 CAD</strong>. Please allow a maximum of <strong className="font-semibold text-black">21 business days</strong> for the arrival of your product.
                </p>
                <div className="bg-gray-50 border border-gray-200 p-5 sm:p-6 space-y-3">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-black">
                    Meet-Up Instructions
                  </p>
                  <p className="text-sm font-medium text-black leading-relaxed">
                    Provide ID or student card when delivered. You will be emailed to let you know where and what time at break to meet in W-O to receive the product you bought. If you are unable to make the scheduled meet-up spot, watch for a follow-up email with the next meet-up time and location.
                  </p>
                </div>
              </div>
            </section>

            <section className="border border-gray-200 p-5 sm:p-8 md:p-12 space-y-6">
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-black shrink-0" />
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold">
                  30-Day Returns & Exchanges
                </h2>
              </div>
              <div className="space-y-4 text-gray-600 font-light leading-relaxed">
                <p>
                  Every order is backed by a <strong className="font-semibold text-black">30-day return policy</strong>. Items must be unworn, undamaged, and returned in their original packaging along with your order receipt.
                </p>
                <p>
                  To initiate a return, exchange, or sizing adjustment, complete the return request form below.
                </p>
              </div>
            </section>

            <section className="bg-gray-50 border border-gray-200 p-5 sm:p-8 md:p-12">
              <form onSubmit={handleReturnSubmit} className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400">
                    Return Form
                  </p>
                  <h2 className="text-3xl font-serif">Submit a Return Request</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="return-full-name" className="text-[10px] uppercase tracking-widest font-bold block">
                      Full Name
                    </label>
                    <Input
                      id="return-full-name"
                      required
                      placeholder="First & Last Name"
                      value={returnForm.fullName}
                      onChange={(e) =>
                        setReturnForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      className="rounded-none bg-white border-gray-200 h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="return-email" className="text-[10px] uppercase tracking-widest font-bold block">
                      Email Address
                    </label>
                    <Input
                      id="return-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={returnForm.email}
                      onChange={(e) =>
                        setReturnForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="rounded-none bg-white border-gray-200 h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="return-item" className="text-[10px] uppercase tracking-widest font-bold block">
                      Product Purchased
                    </label>
                    <Input
                      id="return-item"
                      required
                      placeholder="e.g. Moissanite Heart Bracelet (Gold, 7&quot;)"
                      value={returnForm.itemPurchased}
                      onChange={(e) =>
                        setReturnForm((prev) => ({ ...prev, itemPurchased: e.target.value }))
                      }
                      className="rounded-none bg-white border-gray-200 h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="return-reason" className="text-[10px] uppercase tracking-widest font-bold block">
                      Reason for Return
                    </label>
                    <select
                      id="return-reason"
                      value={returnForm.reason}
                      onChange={(e) =>
                        setReturnForm((prev) => ({ ...prev, reason: e.target.value }))
                      }
                      className="w-full h-12 rounded-none bg-white border border-gray-200 px-3 text-base md:text-sm focus:outline-none focus:ring-1 focus:ring-black"
                    >
                      {returnReasons.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold block">
                    Upload Digital Receipt
                  </label>
                  <input
                    ref={fileInputRef}
                    id="receipt-file-upload"
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  {!receiptFile ? (
                    <label
                      htmlFor="receipt-file-upload"
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center justify-center gap-3 w-full bg-white border border-dashed p-8 text-center cursor-pointer transition-colors ${
                        isDragging
                          ? "border-black bg-gray-100"
                          : "border-gray-300 hover:border-black"
                      }`}
                    >
                      <Upload className="h-6 w-6 text-gray-500" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-black">
                          Click to upload or drag & drop your digital receipt file
                        </p>
                        <p className="text-xs text-gray-500">
                          PNG, JPG, WEBP, GIF, or PDF (max 5 MB)
                        </p>
                      </div>
                    </label>
                  ) : (
                    <div className="bg-white border border-black p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        {receiptFile.previewUrl ? (
                          <img
                            src={receiptFile.previewUrl}
                            alt={receiptFile.name}
                            className="h-14 w-14 object-cover border border-gray-200 shrink-0"
                          />
                        ) : (
                          <div className="h-14 w-14 bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0">
                            <FileText className="h-6 w-6 text-gray-600" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-black truncate">
                            {receiptFile.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatBytes(receiptFile.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={clearSelectedFile}
                        aria-label="Remove uploaded receipt"
                        className="p-2 text-gray-400 hover:text-black transition-colors cursor-pointer shrink-0"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="return-notes" className="text-[10px] uppercase tracking-widest font-bold block">
                    Additional Details
                  </label>
                  <textarea
                    id="return-notes"
                    rows={4}
                    placeholder="Share any details about your order, condition, or preferred exchange..."
                    value={returnForm.notes}
                    onChange={(e) =>
                      setReturnForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="w-full rounded-none bg-white border border-gray-200 p-4 text-base md:text-sm focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-8 text-xs tracking-[0.2em] font-bold"
                >
                  {isSubmitting ? "SUBMITTING..." : "SUBMIT RETURN REQUEST"}
                </Button>
              </form>
            </section>

          </div>
        </div>
      </div>
    </div>
  )
}
