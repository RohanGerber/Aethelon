import { useState, type FormEvent } from "react"
import { Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  })

  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formData.email.trim() || !formData.message.trim()) {
      toast.error("Please enter your email address and message.")
      return
    }

    setIsSending(true)
    try {
      const response = await fetch("/api/contact/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Failed to send message.")
      }

      toast.success("Message sent! We will respond within 24 hours.")
      setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to send message. Please try again.")
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-serif mb-8">Concierge Services</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1 space-y-12">
              <div className="space-y-4">
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400">Get in Touch</h2>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-black" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">+1 (226) 749-4323</p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Mon, 4:00pm - 9:00pm<br />
                      Tues, 4:00pm - 9:00pm<br />
                      Wed, 7:30pm - 9:00pm<br />
                      Thur, 2:20pm - 9:00pm<br />
                      Fri, 2:20pm - 9:00pm<br />
                      Sat, 12:00pm - 9:00pm<br />
                      Sun, 12:00pm - 9:00pm
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold break-all">gerberrohan@gmail.com</p>
                    <p className="text-xs text-gray-500">We respond within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 bg-gray-50 p-6 sm:p-10 md:p-16">
                <h2 className="text-3xl font-serif">Email Me Directly</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-2">
                    <label htmlFor="contact-first-name" className="text-[10px] uppercase tracking-widest font-bold block">First Name</label>
                    <Input
                      id="contact-first-name"
                      value={formData.firstName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                      className="rounded-none bg-white border-gray-200 h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-last-name" className="text-[10px] uppercase tracking-widest font-bold block">Last Name</label>
                    <Input
                      id="contact-last-name"
                      value={formData.lastName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                      className="rounded-none bg-white border-gray-200 h-12"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-[10px] uppercase tracking-widest font-bold block">Email Address</label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className="rounded-none bg-white border-gray-200 h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="text-[10px] uppercase tracking-widest font-bold block">Subject</label>
                  <Input
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    className="rounded-none bg-white border-gray-200 h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-[10px] uppercase tracking-widest font-bold block">Message</label>
                  <textarea
                    id="contact-message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full min-h-[180px] sm:min-h-[200px] rounded-none bg-white border border-gray-200 p-4 text-base md:text-sm focus:outline-none focus:ring-1 focus:ring-black transition-colors"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-8 text-xs tracking-[0.2em] font-bold"
                >
                  {isSending ? "SENDING..." : "SEND MESSAGE"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
