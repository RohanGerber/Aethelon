import * as React from "react"
import { Link } from "react-router-dom"
import { ShoppingBag, Eye } from "lucide-react"
import { Product } from "@/types"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import { getOptimizedImageUrl } from "@/lib/utils"
import { toast } from "sonner"

interface ProductCardProps {
  product: Product
}

function supportsHover(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false
  return window.matchMedia("(hover: hover)").matches
}

export const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({ product }, ref) => {
    const { addToCart } = useCart()
    const [canHover] = React.useState(supportsHover)

    const handleAddToCart = (e: React.MouseEvent) => {
      e.preventDefault()
      addToCart(product)
      toast.success(`${product.name} added to cart`)
    }

    const primaryImg = getOptimizedImageUrl(product.images?.[0], 480)
    const secondaryImg = canHover ? getOptimizedImageUrl(product.images?.[1], 480) : undefined

    return (
      <div
        ref={ref}
        className="group relative"
        id={`product-card-${product.id}`}
      >
        <div className="relative overflow-hidden bg-white">
          <Link to={`/product/${product.id}`} id={`product-link-${product.id}`} className="block">
            {/* Images */}
            <img
              src={primaryImg}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block md:transition-transform md:duration-500 [@media(hover:hover)]:group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {secondaryImg && (
              <img
                src={secondaryImg}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-auto block opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
            )}
          </Link>

          {/* Overlay Actions (desktop hover only so touch taps navigate directly) */}
          {canHover && (
            <div className="pointer-events-none group-hover:pointer-events-auto absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
              <Button
                type="button"
                onClick={handleAddToCart}
                size="icon"
                aria-label={`Add ${product.name} to cart`}
                className="bg-white text-black hover:bg-black hover:text-white rounded-full transition-transform duration-300 translate-y-4 group-hover:translate-y-0"
              >
                <ShoppingBag className="h-5 w-5" />
              </Button>
              <Button
                render={<Link to={`/product/${product.id}`} />}
                size="icon"
                aria-label={`View ${product.name}`}
                className="bg-white text-black hover:bg-black hover:text-white rounded-full transition-transform duration-300 translate-y-4 group-hover:translate-y-0 delay-75"
              >
                <Eye className="h-5 w-5" />
              </Button>
            </div>
          )}
        </div>

        <Link to={`/product/${product.id}`} className="block mt-4 sm:mt-6 space-y-1 text-center">
          <h3 className="text-xs uppercase tracking-[0.2em] font-medium text-gray-500 [@media(hover:hover)]:group-hover:text-black transition-colors">
            {product.category}
          </h3>
          <h2 className="text-lg font-serif tracking-tight">{product.name}</h2>
          {product.price > 0 && (
            <p className="text-sm font-medium">${product.price.toLocaleString()} CAD</p>
          )}
        </Link>
      </div>
    )
  }
)
ProductCard.displayName = "ProductCard"
