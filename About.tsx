import craftsmanshipImg from "@/assets/images/craftsmanship_atelier_1797962887497.jpg"

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <h1 className="text-5xl md:text-7xl font-serif mb-8">The Art of <br /> Rohan Gerber</h1>
            <p className="text-xl text-gray-500 font-light leading-relaxed">
              Crafting timeless elegance since 1998. Our journey is defined by a relentless pursuit of perfection and a deep respect for the traditions of fine jewellery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-16 md:mb-32">
            <div className="aspect-[3/4] overflow-hidden bg-gray-100">
              <img 
                src={craftsmanshipImg} 
                alt="Craftsmanship" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6 md:space-y-8">
              <h2 className="text-3xl font-serif">Uncompromising Quality</h2>
              <p className="text-gray-600 font-light leading-relaxed">
                At Rohan Gerber, we believe that luxury is found in the details. Every gemstone is hand-selected for its brilliance, and every setting is meticulously crafted by our master artisans.
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                Our commitment to excellence extends beyond our designs. We are dedicated to ethical sourcing and sustainable practices, ensuring that our jewellery is as responsible as it is beautiful.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-16 md:mb-32">
            <div className="order-2 md:order-1 space-y-8">
              <h2 className="text-3xl font-serif">A Modern Legacy</h2>
              <p className="text-gray-600 font-light leading-relaxed">
                While we honor the traditions of the past, we are always looking toward the future. Our designs blend classic sophistication with a modern edge, creating pieces that are both relevant today and destined to become tomorrow's heirlooms.
              </p>
              <p className="text-gray-600 font-light leading-relaxed">
                Whether it's a simple gold band or an intricate diamond necklace, every Rohan Gerber piece tells a story of elegance, passion, and enduring style.
              </p>
            </div>
            <div className="order-1 md:order-2 aspect-[3/4] overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800" 
                alt="Design" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
