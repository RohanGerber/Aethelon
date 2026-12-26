import * as React from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Search, ShoppingBag, Menu, X, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn, getOptimizedImageUrl } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useCart } from "@/hooks/useCart"
import { products } from "@/data/products"
import aethelonLogoImg from "@/assets/images/aethelon_logo_sm.png"

const categories = [
  "Earrings",
  "Rings",
  "Necklaces",
  "Chains",
  "Bracelets",
  "Accessories",
]

const popularSearches = [
  "Moissanite",
  "Cuban",
  "Tennis",
  "Cross",
  "Diamond Tester",
  "Ring",
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState("")
  const searchInputRef = React.useRef<HTMLInputElement>(null)
  const { totalItems } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === "/"

  React.useEffect(() => {
    if (!isHome) {
      setIsScrolled(true)
      return
    }
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome])

  React.useEffect(() => {
    setIsSearchOpen(false)
    setIsMobileMenuOpen(false)
  }, [location.pathname, location.search])

  React.useEffect(() => {
    if (!isSearchOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus()
    }, 50)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(timer)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isSearchOpen])

  const trimmedQuery = searchQuery.trim()
  const searchResults = React.useMemo(() => {
    if (!trimmedQuery) return []
    const terms = trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean)
    return products.filter((product) => {
      if (product.hideFromShopAll) return false
      const searchableText = `${product.name} ${product.category}`.toLowerCase()
      return terms.every((term) => searchableText.includes(term))
    })
  }, [trimmedQuery])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trimmedQuery) return
    setIsSearchOpen(false)
    navigate(`/shop?q=${encodeURIComponent(trimmedQuery)}`)
  }

  const handleSelectProduct = (productId: string) => {
    setIsSearchOpen(false)
    setSearchQuery("")
    navigate(`/product/${productId}`)
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
          isScrolled || !isHome || isSearchOpen
            ? "bg-white md:bg-white/95 md:backdrop-blur-md border-b border-black/5 py-3 md:py-4"
            : "bg-transparent py-4 md:py-6"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 md:gap-12">
            {/* Mobile Menu */}
            <div className="flex md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger
                  nativeButton={true}
                  render={
                    <button
                      type="button"
                      aria-label="Open menu"
                      className={cn(
                        "inline-flex items-center justify-center rounded-lg size-8 hover:bg-muted transition-colors",
                        isScrolled || !isHome || isSearchOpen ? "text-black" : "text-white"
                      )}
                    >
                      <Menu className="h-6 w-6" />
                    </button>
                  }
                />
                <SheetContent side="left" className="w-[300px] p-0">
                  <div className="p-6 border-b flex items-center justify-between">
                    <SheetTitle className="sr-only">Aethelon</SheetTitle>
                    <Link to="/" className="inline-block py-1">
                      <img 
                        src={aethelonLogoImg} 
                        alt="Aethelon" 
                        className="h-10 w-auto object-contain"
                      />
                    </Link>
                  </div>
                  <ScrollArea className="h-[calc(100dvh-80px)] overscroll-contain">
                    <div className="flex flex-col p-6 gap-6">
                      <Link to="/shop" className="text-lg font-medium uppercase tracking-widest">Shop All</Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat}
                          to={`/shop?category=${cat}`}
                          className="text-lg font-medium uppercase tracking-widest text-muted-foreground hover:text-black transition-colors"
                        >
                          {cat}
                        </Link>
                      ))}
                      <div className="pt-6 border-t flex flex-col gap-4">
                        <Link to="/about" className="text-sm uppercase tracking-widest">About</Link>
                        <Link to="/contact" className="text-sm uppercase tracking-widest">Contact</Link>
                      </div>
                    </div>
                  </ScrollArea>
                </SheetContent>
              </Sheet>
            </div>

            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center transition-all duration-300 hover:opacity-80 py-1"
            >
              <img 
                src={aethelonLogoImg} 
                alt="Aethelon" 
                className="h-11 w-auto md:h-14 object-contain"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {categories.slice(0, 4).map((cat) => (
                <Link
                  key={cat}
                  to={`/shop?category=${cat}`}
                  className={cn(
                    "text-xs uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity",
                    isScrolled || !isHome || isSearchOpen ? "text-black" : "text-white"
                  )}
                >
                  {cat}
                </Link>
              ))}
            </nav>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search products"
              aria-expanded={isSearchOpen}
              onClick={() => setIsSearchOpen((prev) => !prev)}
              className={cn(isScrolled || !isHome || isSearchOpen ? "text-black" : "text-white")}
            >
              {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Shopping cart"
              className={cn("relative", isScrolled || !isHome || isSearchOpen ? "text-black" : "text-white")}
              render={<Link to="/cart" />}
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold border border-white">
                  {totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Search Drawer */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-t border-black/5 bg-white text-black shadow-xl max-h-[calc(100svh-76px)] overflow-y-auto overscroll-contain"
            >
              <div className="container mx-auto px-4 md:px-8 py-5 md:py-6">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center border-b border-black/20 pb-3">
                  <Search className="h-4 w-4 text-gray-400 mr-3 shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search moissanite chains, bracelets, rings..."
                    className="w-full bg-transparent text-base outline-none placeholder:text-gray-400"
                    aria-label="Search products input"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("")
                        searchInputRef.current?.focus()
                      }}
                      className="text-gray-400 hover:text-black transition-colors px-2 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!trimmedQuery}
                    className="ml-2 text-[10px] uppercase tracking-[0.2em] font-bold px-3 py-1.5 bg-black text-white hover:bg-neutral-800 transition-colors disabled:opacity-30 cursor-pointer shrink-0"
                  >
                    Search
                  </button>
                </form>

                <div className="mt-6">
                  {trimmedQuery ? (
                    searchResults.length > 0 ? (
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                            {searchResults.length} {searchResults.length === 1 ? "Result" : "Results"}
                          </span>
                          <button
                            type="button"
                            onClick={handleSearchSubmit}
                            className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-black hover:opacity-60 transition-opacity cursor-pointer"
                          >
                            View all results
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto pr-1">
                          {searchResults.slice(0, 6).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectProduct(item.id)}
                              className="flex items-center gap-4 p-2.5 border border-black/10 hover:border-black transition-colors text-left bg-white cursor-pointer group"
                            >
                              <div className="w-16 h-16 bg-[#f8f8f8] shrink-0 overflow-hidden flex items-center justify-center">
                                <img
                                  src={getOptimizedImageUrl(item.images[0], 200)}
                                  alt={item.name}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400">
                                  {item.category}
                                </p>
                                <p className="font-serif text-sm text-black truncate">
                                  {item.name}
                                </p>
                                <p className="text-xs font-medium text-gray-700 mt-0.5">
                                  ${item.price.toLocaleString()} CAD
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="py-8 text-center">
                        <p className="font-serif text-lg text-gray-700">
                          No pieces found matching &ldquo;{trimmedQuery}&rdquo;.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setIsSearchOpen(false)
                            navigate("/shop")
                          }}
                          className="mt-3 text-[10px] uppercase tracking-[0.2em] font-bold underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
                        >
                          Browse All Collections
                        </button>
                      </div>
                    )
                  ) : (
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-3">
                        Popular Searches
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {popularSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchQuery(term)
                              searchInputRef.current?.focus()
                            }}
                            className="px-3 py-1.5 border border-black/15 text-xs tracking-wider hover:border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Backdrop */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-40 bg-black/45 md:backdrop-blur-[1px]"
          />
        )}
      </AnimatePresence>
    </>
  )
}

