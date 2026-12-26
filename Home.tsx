import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/ProductCard"
import { products } from "@/data/products"

const collections = [
  { name: "Earrings", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-3937.jpg?v=1768694319&width=480" },
  { name: "Rings", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-8012.jpg?v=1768694975&width=480" },
  { name: "Necklaces", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-3920.jpg?v=1768683582&width=480" },
  { name: "Chains", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-3849.jpg?v=1768680469&width=480" },
  { name: "Bracelets", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-5369.jpg?v=1776152994&width=480" },
  { name: "Accessories", image: "https://www.moissanitesupply.net/cdn/shop/files/IMG-3875.jpg?v=1775704865&width=480" },
]

const bestSellers = products.filter(p => p.isBestSeller).slice(0, 20)

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[100svh] min-h-[560px] w-full flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://media.istockphoto.com/id/1286354786/vector/dark-prism-textured-abstract-background.jpg?s=612x612&w=0&k=20&c=lJiYScAyV7Iqn5FKdxMYCuntLO0ljQkR_oEftweNjmE=" 
            alt="Dark Prism Background" 
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="relative text-center text-white px-4 max-w-4xl w-full flex flex-col items-center mt-12 md:mt-16">
          <h1 className="flex flex-col items-center justify-center mb-6 md:mb-8 w-full">
            <span className="sr-only">Aethelon</span>
            <span className="relative flex items-center justify-center w-[min(92vw,380px)] sm:w-[460px] md:w-[580px] aspect-[16/10] overflow-hidden mix-blend-screen [mask-image:radial-gradient(ellipse_92%_88%_at_50%_50%,black_66%,transparent_100%)]">
              <img
                src="/assets/aistudio/image_138fcb94.png"
                alt="Aethelon"
                decoding="async"
                className="w-full h-full object-cover scale-[1.18] brightness-[0.88] contrast-[1.4] select-none pointer-events-none"
              />
            </span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base font-light tracking-[0.25em] md:tracking-[0.3em] uppercase opacity-80">
            Fine Jewellery Designed to Elevate Your Style.
          </p>
        </div>

      </section>

      {/* Featured Collections */}
      <section className="py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-4">
            <div className="max-w-xl">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400 mb-4">Curated Selections</h2>
              <h3 className="text-4xl md:text-5xl font-serif">The Collections</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {collections.map((col, idx) => (
              <div key={`${col.name}-${idx}`}>
                <Link
                  to={`/shop?category=${col.name}`}
                  className="group relative block overflow-hidden bg-white"
                >
                  <img 
                    src={col.image} 
                    alt={col.name} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block md:transition-transform md:duration-700 [@media(hover:hover)]:group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/25 [@media(hover:hover)]:group-hover:bg-black/40 md:transition-colors md:duration-500" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 md:p-8">
                    <h4 className="text-3xl font-serif mb-4">{col.name}</h4>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-white pb-1 opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 md:transition-all md:duration-500">
                      Shop Now
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl text-left">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400 mb-4">Most Coveted</h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-6">Best Sellers</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Discover our most-loved pieces, handcrafted with precision and designed to be cherished for generations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.slice(0, 6).map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button render={<Link to="/shop" />} variant="outline" className="border-black text-black hover:bg-black hover:text-white rounded-none px-12 py-6 text-xs tracking-[0.2em] font-bold">
              VIEW ALL BEST SELLERS
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
