import { useState } from "react"
import { Link } from "react-router-dom"
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react"
import { useCart } from "@/hooks/useCart"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getOptimizedImageUrl } from "@/lib/utils"

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()
  const [selectedPayment, setSelectedPayment] = useState<"Cash" | "E-Transfer" | null>(null)
  const shippingCost = 1
  const orderTotal = totalPrice + shippingCost

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-32 text-center">
        <div className="container mx-auto px-4">
          <ShoppingBag className="h-16 w-16 mx-auto mb-8 text-gray-200" />
          <h1 className="text-4xl font-serif mb-6">Your Cart is Empty</h1>
          <p className="text-gray-500 font-light mb-10 max-w-md mx-auto">
            It seems you haven't added any luxury pieces to your collection yet.
          </p>
          <Button render={<Link to="/shop" />} className="bg-black text-white hover:bg-gray-900 rounded-none px-12 py-7 text-xs tracking-[0.2em] font-bold">
            CONTINUE SHOPPING
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-serif mb-12">Your Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 sm:gap-6 group">
                <Link to={`/product/${item.id}`} className="block aspect-[3/4] w-24 sm:w-32 bg-gray-100 overflow-hidden shrink-0">
                  <img src={getOptimizedImageUrl(item.images?.[0], 240)} alt={item.name} loading="lazy" decoding="async" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </Link>
                <div className="flex-grow min-w-0 flex flex-col justify-between py-1 sm:py-2 gap-3">
                  <div className="flex justify-between items-start gap-3">
                    <div className="min-w-0">
                      <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-1">{item.category}</h3>
                      <Link to={`/product/${item.id}`} className="text-base sm:text-lg font-serif hover:opacity-70 transition-opacity break-words">{item.name}</Link>
                    </div>
                    <p className="font-medium shrink-0 whitespace-nowrap text-sm sm:text-base">${(item.price * item.quantity).toLocaleString()} CAD</p>
                  </div>
                  
                  <div className="flex justify-between items-center gap-2 flex-wrap">
                    <div className="flex items-center border border-gray-200">
                      <button 
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-10 w-10 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-10 w-10 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button 
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="py-2 text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toLocaleString()} CAD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span>${shippingCost} CAD</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Estimated Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-serif">
                <span>Total</span>
                <span>${orderTotal.toLocaleString()} CAD</span>
              </div>

              <Button
                render={
                  <Link
                    to={
                      selectedPayment
                        ? `/checkout?payment=${selectedPayment === "Cash" ? "cash" : "e-transfer"}`
                        : "/checkout"
                    }
                  />
                }
                className="w-full bg-black text-white hover:bg-gray-900 rounded-none py-8 text-xs tracking-[0.2em] font-bold"
              >
                <span className="flex items-center justify-center gap-2">
                  PROCEED TO CHECKOUT
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>

              <div className="pt-4 space-y-4">
                <p className="text-[10px] text-gray-400 text-center uppercase tracking-widest">Secure Payment Options</p>
                <div className="flex justify-center gap-3">
                  {(["Cash", "E-Transfer"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedPayment(option)}
                      className={`px-4 py-2 border text-[10px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                        selectedPayment === option
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-black"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
