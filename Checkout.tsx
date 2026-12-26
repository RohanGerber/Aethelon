import * as React from "react"
import { useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { ChevronLeft, ShieldCheck, Lock, ArrowDown } from "lucide-react"
import { useCart } from "@/hooks/useCart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { getOptimizedImageUrl } from "@/lib/utils"
import { toast } from "sonner"

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [isProcessing, setIsProcessing] = useState(false)
  const [customerEmail, setCustomerEmail] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"e-transfer" | "cash">(() =>
    searchParams.get("payment") === "cash" ? "cash" : "e-transfer"
  )
  const [cashDetails, setCashDetails] = useState({ firstName: "", lastName: "", grade: "", email: "" })
  const shippingCost = 1
  const orderTotal = totalPrice + shippingCost

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      const response = await fetch("/api/orders/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: customerEmail.trim(),
          },
          paymentMethod,
          cashDetails:
            paymentMethod === "cash"
              ? {
                  firstName: cashDetails.firstName.trim(),
                  lastName: cashDetails.lastName.trim(),
                  grade: cashDetails.grade.trim(),
                  email: cashDetails.email.trim(),
                }
              : undefined,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            price: item.price,
            quantity: item.quantity,
            image: item.images?.[0] ?? "",
          })),
        }),
      })

      const data = await response.json().catch(() => null)
      if (!response.ok || !data?.ok || data.delivered === false) {
        throw new Error(data?.error || data?.reason || "Failed to place order.")
      }

      toast.success("Order placed successfully!")
      if (data.delivered && data.receiptDelivered === false) {
        toast.warning(data.receiptWarning || "We received your order, but could not send the receipt email.")
      }
      clearCart()
      navigate("/")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to place order. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-32 text-center">
        <h1 className="text-2xl font-serif mb-6">Your cart is empty</h1>
        <Button render={<Link to="/shop" />} variant="link">
          Return to Shop
        </Button>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center gap-4 mb-12">
          <Link to="/cart" className="text-gray-400 hover:text-black transition-colors">
            <ChevronLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-3xl font-serif">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Checkout Form */}
          <form onSubmit={handlePlaceOrder} className="space-y-12">
            <section className="space-y-6">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Contact Information</h2>
              <Input
                type="email"
                placeholder="Email Address"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
                className="rounded-none bg-white border-gray-200"
              />
              <div className="flex items-center gap-2">
                <input type="checkbox" id="newsletter" className="rounded-none" />
                <label htmlFor="newsletter" className="text-xs text-gray-500 uppercase tracking-widest">Keep me updated on new collections</label>
              </div>
            </section>

            <section className="space-y-6">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Identification</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  className="rounded-none bg-white border-gray-200"
                />
                <Input
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  className="rounded-none bg-white border-gray-200"
                />
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Payment Method</h2>
                <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase tracking-widest">
                  <Lock className="h-3 w-3" />
                  Secure SSL
                </div>
              </div>
              <div
                onClick={() => setPaymentMethod("e-transfer")}
                className={`bg-white border p-6 space-y-6 transition-colors cursor-pointer ${
                  paymentMethod === "e-transfer" ? "border-black" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === "e-transfer" ? "border-black" : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "e-transfer" && (
                        <span className="h-2 w-2 rounded-full bg-black" />
                      )}
                    </span>
                    <span className="text-sm font-medium">E-Transfer (Optional)</span>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-200 p-4 space-y-2 text-xs text-gray-600 leading-relaxed">
                  <p className="text-black font-medium uppercase tracking-widest text-[10px]">
                    Interac E-Transfer Instructions
                  </p>
                  <p className="break-words">
                    Send <span className="font-semibold text-black">${orderTotal.toLocaleString()} CAD</span> via Interac e-Transfer to{" "}
                    <span className="font-semibold text-black break-all">gerberrohan@gmail.com</span>.
                  </p>
                  <p>
                    Include your <strong className="font-bold text-black">first and last name and email</strong> in the transfer memo. Auto-deposit is enabled, so no security question is needed. If paying by cash instead, you may skip this option.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod("cash")}
                className={`bg-white border p-6 space-y-6 transition-colors cursor-pointer ${
                  paymentMethod === "cash" ? "border-black" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === "cash" ? "border-black" : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "cash" && (
                        <span className="h-2 w-2 rounded-full bg-black" />
                      )}
                    </span>
                    <span className="text-sm font-medium">Cash</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      placeholder="First Name"
                      value={cashDetails.firstName}
                      onFocus={() => setPaymentMethod("cash")}
                      onChange={(e) => setCashDetails(prev => ({ ...prev, firstName: e.target.value }))}
                      required={paymentMethod === "cash"}
                      className="rounded-none border-gray-200"
                    />
                    <Input
                      placeholder="Last Name"
                      value={cashDetails.lastName}
                      onFocus={() => setPaymentMethod("cash")}
                      onChange={(e) => setCashDetails(prev => ({ ...prev, lastName: e.target.value }))}
                      required={paymentMethod === "cash"}
                      className="rounded-none border-gray-200"
                    />
                  </div>
                  <Input
                    placeholder="Grade"
                    value={cashDetails.grade}
                    onFocus={() => setPaymentMethod("cash")}
                    onChange={(e) => setCashDetails(prev => ({ ...prev, grade: e.target.value }))}
                    required={paymentMethod === "cash"}
                    className="rounded-none border-gray-200"
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    value={cashDetails.email}
                    onFocus={() => setPaymentMethod("cash")}
                    onChange={(e) => setCashDetails(prev => ({ ...prev, email: e.target.value }))}
                    required={paymentMethod === "cash"}
                    className="rounded-none border-gray-200"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-center gap-2 text-black">
                  <ArrowDown className="h-5 w-5 stroke-[2.5]" />
                  <span className="text-base md:text-lg font-extrabold uppercase tracking-[0.2em]">
                    READ THIS
                  </span>
                  <ArrowDown className="h-5 w-5 stroke-[2.5]" />
                </div>
                <div className="bg-white border-2 border-black p-6">
                  <p className="text-sm font-bold text-black leading-relaxed">
                    Provide ID or student card when delivered. You will be emailed to let you know where and what time at break to meet in W-O to get the product you bought. If you don't show up to the meet up spot, be ready for a follow up email regarding the next meet up spot.
                  </p>
                </div>
              </div>
            </section>

            <Button 
              type="submit" 
              disabled={isProcessing}
              className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-8 text-xs tracking-[0.2em] font-bold"
            >
              {isProcessing ? "PROCESSING..." : `PAY $${orderTotal.toLocaleString()} CAD`}
            </Button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 p-6 sm:p-8 space-y-8 lg:sticky lg:top-28">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold">In Your Bag</h2>
              
              <div className="space-y-6 pt-3 max-h-[400px] overflow-auto pr-2 no-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="relative aspect-[3/4] w-16 bg-gray-100 shrink-0">
                      <img src={getOptimizedImageUrl(item.images?.[0], 200)} alt={item.name} loading="lazy" decoding="async" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow min-w-0 flex flex-col justify-center">
                      <h3 className="text-sm font-serif break-words">{item.name}</h3>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <p className="text-sm font-medium shrink-0 whitespace-nowrap">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span>${totalPrice.toLocaleString()} CAD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span>${shippingCost} CAD</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between text-xl font-serif">
                <span>Total</span>
                <span>${orderTotal.toLocaleString()} CAD</span>
              </div>

              <div className="bg-gray-50 p-4 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-gray-400" />
                <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-relaxed">
                  Your purchase is protected by our luxury satisfaction guarantee and secure SSL encryption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
