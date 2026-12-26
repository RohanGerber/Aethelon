import { useState, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import { X } from "lucide-react"
import { products } from "@/data/products"
import { ProductCard } from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import { Category } from "@/types"

const categories: Category[] = ["Shop All", "Earrings", "Rings", "Necklaces", "Chains", "Bracelets", "Accessories"]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get("category") as Category || "Shop All"
  const queryParam = (searchParams.get("q") || "").trim()
  const [sortBy, setSortBy] = useState("featured")

  const filteredProducts = useMemo(() => {
    let result = [...products]
    if (categoryParam !== "Shop All") {
      result = result.filter(p => 
        p.category === categoryParam || 
        (categoryParam === "Bracelets" && (p.category === "Bracelets" || p.category === "Bracelets and Watches")) ||
        (categoryParam === "Bracelets and Watches" && (p.category === "Bracelets" || p.category === "Bracelets and Watches"))
      )
    } else {
      result = result.filter(p => !p.hideFromShopAll)
    }

    if (queryParam) {
      const terms = queryParam.toLowerCase().split(/\s+/).filter(Boolean)
      result = result.filter((p) => {
        const searchableText = `${p.name} ${p.category}`.toLowerCase()
        return terms.every((term) => searchableText.includes(term))
      })
    }
    
    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price)
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price)
    if (sortBy === "newest") result.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
    
    return result
  }, [categoryParam, queryParam, sortBy])

  const handleCategoryChange = (cat: Category) => {
    const nextParams: Record<string, string> = { category: cat }
    if (queryParam) nextParams.q = queryParam
    setSearchParams(nextParams)
  }

  const clearSearch = () => {
    if (categoryParam !== "Shop All") {
      setSearchParams({ category: categoryParam })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">
            {queryParam ? `Search: "${queryParam}"` : categoryParam}
          </h1>
          <div className="flex items-center justify-center gap-4">
            <p className="text-gray-500 font-light tracking-widest uppercase text-xs">
              {filteredProducts.length} {filteredProducts.length === 1 ? "Exquisite Piece" : "Exquisite Pieces"}
            </p>
            {queryParam && (
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] font-bold text-black underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
              >
                <X className="h-3 w-3" />
                Clear Search
              </button>
            )}
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-y border-black/5 py-6">
          <div className="flex items-center gap-8 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`text-[10px] uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-colors ${
                  categoryParam === cat ? "text-black border-b border-black" : "text-gray-400 hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold">
              <span className="text-gray-400">Sort By:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent outline-none cursor-pointer text-base md:text-[10px] uppercase tracking-[0.1em] md:tracking-[0.2em] font-bold"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12 md:gap-y-16">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-gray-500 font-serif text-2xl">
              {queryParam
                ? `No pieces found matching "${queryParam}".`
                : "No pieces found in this collection."}
            </p>
            <Button 
              variant="link" 
              onClick={() => setSearchParams({ category: "Shop All" })}
              className="mt-4 uppercase tracking-widest text-xs font-bold"
            >
              View All Collections
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
