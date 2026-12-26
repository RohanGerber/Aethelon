import { Link } from "react-router-dom"
import { Mail, Phone, X } from "lucide-react"
import { Dialog } from "@base-ui/react/dialog"
import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Shop Links */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Collections</h4>
            <ul className="space-y-3">
              <li><Link to="/shop?category=Earrings" className="text-sm text-gray-400 hover:text-white transition-colors">Earrings</Link></li>
              <li><Link to="/shop?category=Rings" className="text-sm text-gray-400 hover:text-white transition-colors">Rings</Link></li>
              <li><Link to="/shop?category=Necklaces" className="text-sm text-gray-400 hover:text-white transition-colors">Necklaces</Link></li>
              <li><Link to="/shop?category=Chains" className="text-sm text-gray-400 hover:text-white transition-colors">Chains</Link></li>
              <li><Link to="/shop?category=Bracelets" className="text-sm text-gray-400 hover:text-white transition-colors">Bracelets</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/shipping-returns" className="text-sm text-gray-400 hover:text-white transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Contact Rohan Gerber Directly</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+1 (226) 749-4323</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="h-4 w-4" />
                <span>gerberrohan@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-12">
          <Dialog.Root>
            <Dialog.Trigger
              className="border border-white/30 bg-transparent px-6 py-3 text-xs uppercase tracking-[0.2em] font-bold text-white hover:bg-white hover:text-black hover:border-white transition-colors cursor-pointer"
            >
              What is Moissanite?
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 md:supports-backdrop-filter:backdrop-blur-xs transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
              <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 bg-white text-black p-6 sm:p-10 shadow-2xl border border-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 max-h-[calc(100svh-2rem)] overflow-y-auto">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] font-bold text-gray-400 mb-2">
                      Gemstone Guide
                    </p>
                    <Dialog.Title className="text-3xl sm:text-4xl font-serif text-black">
                      What is Moissanite?
                    </Dialog.Title>
                  </div>
                  <Dialog.Close
                    aria-label="Close"
                    className="p-2 -mr-2 -mt-2 text-gray-500 hover:text-black transition-colors cursor-pointer shrink-0"
                  >
                    <X className="h-5 w-5" />
                  </Dialog.Close>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                  <Dialog.Description>
                    Moissanite is a lab-grown gemstone that looks almost identical to a diamond, sparkles even more, and costs a fraction of the price. Originally discovered in a meteorite crater, almost all moissanite sold today is made in a lab because natural moissanite is practically impossible to find.
                  </Dialog.Description>
                  <p>
                    Think of it like a high-end alternative to a diamond—not a cheap &ldquo;fake&rdquo; like cubic zirconia that scratches or turns cloudy over time, but its own real, super-tough gemstone.
                  </p>
                </div>

                <div className="mt-8">
                  <Dialog.Close className="w-full bg-black text-white hover:bg-gray-900 py-4 text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer">
                    Got It
                  </Dialog.Close>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-500">
          <p>© 2024 ROHAN GERBER LUXURY JEWELLERY. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>AMEX</span>
            <span>APPLE PAY</span>
            <span>GOOGLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
