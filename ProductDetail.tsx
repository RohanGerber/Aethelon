import { useParams, Link } from "react-router-dom"
import { useState, useMemo, useEffect, useRef, type TouchEvent } from "react"
import { ShieldCheck, Truck, RotateCcw, ChevronRight, ChevronLeft, Star } from "lucide-react"
import { products } from "@/data/products"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/hooks/useCart"
import { ProductCard } from "@/components/ProductCard"
import { toast } from "sonner"
import { cn, getOptimizedImageUrl } from "@/lib/utils"

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [activeImage, setActiveImage] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const product = useMemo(() => products.find(p => p.id === id) ?? products.find(p => p.id === id?.split('-')[0]), [id])
  const isBlackMoissaniteStuds = useMemo(() => 
    Boolean(product && (
      product.id === '23' || 
      product.name.toLowerCase().includes('black moissanite stud')
    )),
    [product]
  )
  const isPrincessCutEarrings = useMemo(() => 
    Boolean(product && (
      product.id === '25' || 
      product.name.toLowerCase().includes('princess cut')
    )),
    [product]
  )
  const isMoissaniteRing = useMemo(() => 
    Boolean(product && (
      product.id === '2' || 
      product.id === '7' ||
      product.id === '11' ||
      product.id === '16' ||
      product.id === '28' ||
      product.name.toLowerCase().includes('moissanite stud ring') ||
      product.name.toLowerCase().includes('moissanite halo ring') ||
      product.name.toLowerCase().includes('triple row ring') ||
      product.name.toLowerCase().includes('cuban ring') ||
      product.name.toLowerCase().includes('cross ring')
    )),
    [product]
  )
  const isTripleRowRing = useMemo(() => 
    Boolean(product && (
      product.id === '11' || 
      product.name.toLowerCase().includes('triple row ring')
    )),
    [product]
  )
  const isCubanRing = useMemo(() => 
    Boolean(product && (
      product.id === '28' || 
      product.name.toLowerCase().includes('cuban ring')
    )),
    [product]
  )
  const isCrossRing = useMemo(() => 
    Boolean(product && (
      product.id === '16' || 
      product.name.toLowerCase().includes('cross ring')
    )),
    [product]
  )
  const isCrossNecklace = useMemo(() => 
    Boolean(product && (
      product.id === '3' || 
      product.name.toLowerCase().includes('cross necklace') ||
      product.name.toLowerCase().includes('cross pendant')
    )),
    [product]
  )
  const isStarStudChain = useMemo(() => 
    Boolean(product && (
      product.id === '33' || 
      product.name.toLowerCase().includes('star stud chain')
    )),
    [product]
  )
  const isTennisChain = useMemo(() => 
    Boolean(product && (
      product.id === '34' || 
      (product.name.toLowerCase().includes('tennis chain') && !product.name.toLowerCase().includes('black'))
    )),
    [product]
  )
  const isBlackTennisChain = useMemo(() => 
    Boolean(product && (
      product.id === '36' || 
      product.name.toLowerCase().includes('black tennis chain')
    )),
    [product]
  )
  const isBlackTennisBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '13' || 
      (product.name.toLowerCase().includes('black tennis bracelet') && product.category === 'Bracelets')
    )),
    [product]
  )
  const isMoissaniteTennisBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '38' || 
      product.name.toLowerCase().includes('moissanite tennis bracelet')
    )),
    [product]
  )
  const isInfinityCubanBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '39' || 
      product.name.toLowerCase().includes('infinity cuban bracelet')
    )),
    [product]
  )
  const isCubanLinkBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '40' || 
      product.name.toLowerCase().includes('cuban link bracelet')
    )),
    [product]
  )
  const isMoissaniteCrossBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '41' || 
      product.name.toLowerCase().includes('moissanite cross bracelet')
    )),
    [product]
  )
  const isMoissaniteHeartBracelet = useMemo(() => 
    Boolean(product && (
      product.id === '42' || 
      product.name.toLowerCase().includes('moissanite heart bracelet')
    )),
    [product]
  )
  const isCubanChain = useMemo(() => 
    Boolean(product && (
      product.id === '35' || 
      product.name.toLowerCase().includes('cuban chain')
    )),
    [product]
  )
  const isCrossLinkChain = useMemo(() => 
    Boolean(product && (
      product.id === '37' || 
      product.name.toLowerCase().includes('cross link chain')
    )),
    [product]
  )
  const isTeardropNecklace = useMemo(() => 
    Boolean(product && (
      product.id === '30' || 
      product.name.toLowerCase().includes('teardrop necklace')
    )),
    [product]
  )
  const ringSizeLabel = isTripleRowRing ? "6 through 9" : "Adjustable"
  const isCustomizableEarrings = useMemo(() => 
    Boolean(product && (
      product.id === '1' || 
      product.id === '2' || 
      product.id === '4' || 
      product.id === '7' ||
      product.id === '11' ||
      product.id === '16' ||
      product.id === '23' ||
      product.id === '24' ||
      product.id === '25' ||
      product.id === '26' ||
      product.id === '27' ||
      product.id === '28' ||
      product.id === '29' ||
      product.id === '30' ||
      product.name.toLowerCase().includes('stud necklace') ||
      product.name.toLowerCase().includes('teardrop necklace') ||
      product.name.toLowerCase().includes('moissanite stud earrings') ||
      product.name.toLowerCase().includes('moissanite stud ring') ||
      product.name.toLowerCase().includes('moissanite halo earrings') ||
      product.name.toLowerCase().includes('moissanite halo ring') ||
      product.name.toLowerCase().includes('triple row ring') ||
      product.name.toLowerCase().includes('cuban ring') ||
      product.name.toLowerCase().includes('cross ring') ||
      product.name.toLowerCase().includes('flower earrings') ||
      product.name.toLowerCase().includes('princess cut') ||
      product.name.toLowerCase().includes('cross earrings') ||
      product.name.toLowerCase().includes('cross stud earrings')
    )),
    [product]
  )
  const availableSizes = useMemo(() => {
    if (isTripleRowRing) {
      return ["2.0 CT", "3.0 CT"] as const
    }
    if (isCubanLinkBracelet) {
      return ["6 mm", "8 mm"] as const
    }
    if (isBlackTennisBracelet || isMoissaniteTennisBracelet) {
      return ["0.1 CT (2MM)", "0.3 CT (3MM)", "0.5 CT (4MM)"] as const
    }
    if (isBlackTennisChain) {
      return ["0.3 CT (4MM)", "0.5 CT (5MM)"] as const
    }
    if (isTennisChain) {
      return ["0.1 CT (3MM)", "0.3 CT (4MM)", "0.5 CT (5MM)"] as const
    }
    if (isTeardropNecklace) {
      return ["1.0 CT", "2.0 CT", "3.0 CT"] as const
    }
    if (isMoissaniteRing) {
      return ["1.0 CT", "2.0 CT"] as const
    }
    return ["0.5 CT", "1.0 CT", "2.0 CT"] as const
  }, [isMoissaniteRing, isTripleRowRing, isTeardropNecklace, isTennisChain, isBlackTennisChain, isBlackTennisBracelet, isMoissaniteTennisBracelet, isCubanLinkBracelet])

  const [selectedColor, setSelectedColor] = useState<string>(() =>
    product && (product.id === '23' || product.name.toLowerCase().includes('black moissanite stud'))
      ? "Black"
      : "Silver"
  )
  const [selectedSize, setSelectedSize] = useState<string>(() => {
    if (product?.id === '11' || product?.name.toLowerCase().includes('triple row ring')) {
      return "2.0 CT"
    }
    if (product && (product.id === '40' || product.name.toLowerCase().includes('cuban link bracelet'))) {
      return "6 mm"
    }
    if (product && (product.id === '13' || (product.name.toLowerCase().includes('black tennis bracelet') && product.category === 'Bracelets') || product.id === '38' || product.name.toLowerCase().includes('moissanite tennis bracelet'))) {
      return "0.1 CT (2MM)"
    }
    if (product && (product.id === '36' || product.name.toLowerCase().includes('black tennis chain'))) {
      return "0.3 CT (4MM)"
    }
    if (product && (product.id === '34' || (product.name.toLowerCase().includes('tennis chain') && !product.name.toLowerCase().includes('black')))) {
      return "0.1 CT (3MM)"
    }
    if (product && (product.id === '2' || product.id === '7' || product.id === '16' || product.id === '28' || product.id === '30' || product.name.toLowerCase().includes('cuban ring') || product.name.toLowerCase().includes('cross ring') || product.name.toLowerCase().includes('teardrop necklace'))) {
      return "1.0 CT"
    }
    return "0.5 CT"
  })
  const [selectedRingSize, setSelectedRingSize] = useState<string>(() => {
    if (product?.id === '28' || product?.name.toLowerCase().includes('cuban ring')) {
      return "7"
    }
    return "6"
  })
  const tripleRowRingSizes = ["6", "7", "8", "9"] as const
  const cubanRingSizes = ["7", "8", "9", "10"] as const
  const starStudChainLengths = ['16"', '18"', '20"', '22"', '24"'] as const
  const cubanChainLengths = ['16"', '18"', '20"', '24"'] as const
  const crossLinkChainLengths = ['16"', '18"', '20"', '22"'] as const
  const blackTennisBraceletLengths = ['6.5"', '7"', '7.5"', '8"'] as const
  const activeChainLengths = (isBlackTennisBracelet || isMoissaniteTennisBracelet || isInfinityCubanBracelet || isCubanLinkBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet)
    ? blackTennisBraceletLengths
    : isCubanChain
    ? cubanChainLengths
    : isCrossLinkChain
    ? crossLinkChainLengths
    : starStudChainLengths
  const tennisChainMaterials = [
    "CZ (Does not pass diamond tester)",
    "Moissanite",
  ] as const
  const cubanChainMaterials = [
    "CZ (doesn't pass diamond tester)",
  ] as const
  const crossLinkChainMaterials = [
    "Moissanite",
    "CZ (does not pass diamond test)",
  ] as const
  const [selectedChainLength, setSelectedChainLength] = useState<string>(() => {
    if (product && (product.id === '13' || (product.name.toLowerCase().includes('black tennis bracelet') && product.category === 'Bracelets') || product.id === '38' || product.name.toLowerCase().includes('moissanite tennis bracelet') || product.id === '39' || product.name.toLowerCase().includes('infinity cuban bracelet') || product.id === '40' || product.name.toLowerCase().includes('cuban link bracelet') || product.id === '41' || product.name.toLowerCase().includes('moissanite cross bracelet') || product.id === '42' || product.name.toLowerCase().includes('moissanite heart bracelet'))) {
      return '6.5"'
    }
    return '16"'
  })
  const [selectedMaterial, setSelectedMaterial] = useState<string>(() => {
    if (product && (product.id === '35' || product.name.toLowerCase().includes('cuban chain'))) {
      return "CZ (doesn't pass diamond tester)"
    }
    if (product && (product.id === '37' || product.name.toLowerCase().includes('cross link chain'))) {
      return "Moissanite"
    }
    return "CZ (Does not pass diamond tester)"
  })
  const isSizedRing = isTripleRowRing || isCubanRing || isCrossRing
  const activeRingSizes = isCubanRing ? cubanRingSizes : tripleRowRingSizes

  useEffect(() => {
    if (isBlackMoissaniteStuds) {
      setSelectedColor("Black")
    } else {
      setSelectedColor("Silver")
    }
    if (isTripleRowRing) {
      setSelectedSize("2.0 CT")
    } else if (isCubanLinkBracelet) {
      setSelectedSize("6 mm")
    } else if (isBlackTennisBracelet || isMoissaniteTennisBracelet) {
      setSelectedSize("0.1 CT (2MM)")
    } else if (isBlackTennisChain) {
      setSelectedSize("0.3 CT (4MM)")
    } else if (isTennisChain) {
      setSelectedSize("0.1 CT (3MM)")
    } else if (isMoissaniteRing || isTeardropNecklace) {
      setSelectedSize("1.0 CT")
    } else {
      setSelectedSize("0.5 CT")
    }
    if (isCubanRing) {
      setSelectedRingSize("7")
    } else {
      setSelectedRingSize("6")
    }
    if (isBlackTennisBracelet || isMoissaniteTennisBracelet || isInfinityCubanBracelet || isCubanLinkBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) {
      setSelectedChainLength('6.5"')
    } else {
      setSelectedChainLength('16"')
    }
    if (isCubanChain) {
      setSelectedMaterial("CZ (doesn't pass diamond tester)")
    } else if (isCrossLinkChain) {
      setSelectedMaterial("Moissanite")
    } else {
      setSelectedMaterial("CZ (Does not pass diamond tester)")
    }
    setActiveImage(0)
  }, [id, isBlackMoissaniteStuds, isMoissaniteRing, isTripleRowRing, isCubanRing, isCrossRing, isTeardropNecklace, isTennisChain, isBlackTennisChain, isBlackTennisBracelet, isMoissaniteTennisBracelet, isInfinityCubanBracelet, isCubanLinkBracelet, isMoissaniteCrossBracelet, isMoissaniteHeartBracelet, isCubanChain, isCrossLinkChain])

  useEffect(() => {
    if (isBlackTennisChain && selectedSize === "0.5 CT (5MM)" && selectedChainLength === '16"') {
      setSelectedChainLength('18"')
    }
  }, [isBlackTennisChain, selectedSize, selectedChainLength])

  const sizePriceAdjustments = useMemo((): Record<string, number> => {
    if (isTripleRowRing) {
      return {
        "2.0 CT": 0,
        "3.0 CT": 10,
      }
    }
    if (isCubanLinkBracelet) {
      return {
        "6 mm": 0,
        "8 mm": 10,
      }
    }
    if (isMoissaniteTennisBracelet) {
      return {
        "0.1 CT (2MM)": 0,
        "0.3 CT (3MM)": 20,
        "0.5 CT (4MM)": 40,
      }
    }
    if (isBlackTennisChain) {
      return {
        "0.3 CT (4MM)": 0,
        "0.5 CT (5MM)": 60,
      }
    }
    if (isTennisChain) {
      if (selectedMaterial === "CZ (Does not pass diamond tester)") {
        return {
          "0.1 CT (3MM)": 0,
          "0.3 CT (4MM)": 0,
          "0.5 CT (5MM)": 0,
        }
      }
      return {
        "0.1 CT (3MM)": 0,
        "0.3 CT (4MM)": 290,
        "0.5 CT (5MM)": 434,
      }
    }
    if (isTeardropNecklace) {
      return {
        "1.0 CT": 0,
        "2.0 CT": 10,
        "3.0 CT": 20,
      }
    }
    if (isMoissaniteRing) {
      return {
        "1.0 CT": 0,
        "2.0 CT": 10,
      }
    }
    return {
      "0.5 CT": 0,
      "1.0 CT": 10,
      "2.0 CT": 20,
    }
  }, [isMoissaniteRing, isTripleRowRing, isTeardropNecklace, isTennisChain, isBlackTennisChain, isMoissaniteTennisBracelet, isCubanLinkBracelet, selectedMaterial])

  const chainLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '16"': 0,
    '18"': 0,
    '20"': 10,
    '22"': 10,
    '24"': 10,
  }), [])

  const cubanChainLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '16"': 0,
    '18"': 10,
    '20"': 20,
    '24"': 30,
  }), [])

  const blackTennisChainLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '16"': 0,
    '18"': 10,
    '20"': 20,
    '22"': 30,
    '24"': 40,
  }), [])

  const crossLinkChainLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '16"': 0,
    '18"': 40,
    '20"': 80,
    '22"': 120,
  }), [])

  const blackTennisBraceletLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '6.5"': 0,
    '7"': 10,
    '7.5"': 20,
    '8"': 30,
  }), [])

  const moissaniteTennisBraceletLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '6.5"': 0,
    '7"': 6,
    '7.5"': 12,
    '8"': 18,
  }), [])

  const cubanLinkBraceletLengthPriceAdjustments: Record<string, number> = useMemo(() => ({
    '6.5"': 0,
    '7"': 15,
    '7.5"': 30,
    '8"': 45,
  }), [])

  const currentPrice = useMemo(() => {
    if (!product) return 0
    if (isCrossRing || isCrossNecklace) {
      return product.price
    }
    if (isBlackTennisBracelet || isInfinityCubanBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) {
      return product.price + (blackTennisBraceletLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isMoissaniteTennisBracelet) {
      return product.price + (sizePriceAdjustments[selectedSize] ?? 0) + (moissaniteTennisBraceletLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isCubanLinkBracelet) {
      return product.price + (sizePriceAdjustments[selectedSize] ?? 0) + (cubanLinkBraceletLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isBlackTennisChain) {
      return product.price + (sizePriceAdjustments[selectedSize] ?? 0) + (blackTennisChainLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isCubanChain) {
      return product.price + (cubanChainLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isTennisChain) {
      const basePrice = selectedMaterial === "CZ (Does not pass diamond tester)" ? 160 : 600
      return basePrice + (sizePriceAdjustments[selectedSize] ?? 0)
    }
    if (isCrossLinkChain) {
      const basePrice = selectedMaterial.startsWith("CZ") ? product.price - 100 : product.price
      return basePrice + (crossLinkChainLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isStarStudChain) {
      return product.price + (chainLengthPriceAdjustments[selectedChainLength] ?? 0)
    }
    if (isCustomizableEarrings) {
      return product.price + (sizePriceAdjustments[selectedSize] ?? 0)
    }
    return product.price
  }, [product, isCustomizableEarrings, isCrossRing, isCrossNecklace, isStarStudChain, isTennisChain, isBlackTennisChain, isBlackTennisBracelet, isMoissaniteTennisBracelet, isInfinityCubanBracelet, isCubanLinkBracelet, isMoissaniteCrossBracelet, isMoissaniteHeartBracelet, isCubanChain, isCrossLinkChain, selectedMaterial, selectedSize, sizePriceAdjustments, selectedChainLength, chainLengthPriceAdjustments, cubanChainLengthPriceAdjustments, blackTennisChainLengthPriceAdjustments, crossLinkChainLengthPriceAdjustments, blackTennisBraceletLengthPriceAdjustments, moissaniteTennisBraceletLengthPriceAdjustments, cubanLinkBraceletLengthPriceAdjustments])

  const handleColorSelect = (color: "Gold" | "Silver" | "Black" | "Silver & Black" | "Black & Gold") => {
    setSelectedColor(color)
    if (color === "Gold" && product && product.images.length > 1) {
      setActiveImage(1)
    } else if (color === "Silver & Black" && product && product.images.length > 2) {
      setActiveImage(2)
    } else if (color === "Black & Gold" && product && product.images.length > 3) {
      setActiveImage(3)
    } else if (color === "Silver" && product && product.images.length > 0) {
      setActiveImage(0)
    } else if (color === "Black" && product && product.images.length > 0) {
      setActiveImage(0)
    }
  }

  const relatedProducts = useMemo(() => 
    products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4),
    [product]
  )

  if (!product) return <div className="pt-32 text-center">Product not found</div>

  const handleAddToCart = () => {
    const ringDetail = isSizedRing 
      ? `, Size ${selectedRingSize}` 
      : isMoissaniteRing 
      ? `, ${ringSizeLabel}` 
      : ''
    const itemToAdd = isCrossRing
      ? {
          ...product,
          id: `${product.id}-${selectedColor}-${selectedRingSize}`,
          name: `${product.name} (${selectedColor}${ringDetail})`,
          price: currentPrice
        }
      : isCrossNecklace
      ? {
          ...product,
          id: `${product.id}-${selectedColor.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedColor})`,
          price: currentPrice
        }
      : isBlackTennisChain
      ? {
          ...product,
          id: `${product.id}-${selectedSize.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedSize}, ${selectedChainLength})`,
          price: currentPrice
        }
      : isTennisChain
      ? {
          ...product,
          id: `${product.id}-${selectedMaterial.replace(/[^a-zA-Z0-9]/g, '')}-${selectedSize.replace(/[^a-zA-Z0-9]/g, '')}-${selectedColor.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedMaterial}, ${selectedSize}, ${selectedColor}, ${selectedChainLength})`,
          price: currentPrice
        }
      : isCubanChain
      ? {
          ...product,
          id: `${product.id}-${selectedMaterial.replace(/[^a-zA-Z0-9]/g, '')}-${selectedColor.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedMaterial}, ${selectedColor}, ${selectedChainLength})`,
          price: currentPrice
        }
      : isCrossLinkChain
      ? {
          ...product,
          id: `${product.id}-${selectedMaterial.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedMaterial}, ${selectedChainLength})`,
          price: currentPrice
        }
      : (isStarStudChain || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet)
      ? {
          ...product,
          id: `${product.id}-${selectedColor.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedColor}, ${selectedChainLength})`,
          price: currentPrice
        }
      : (isBlackTennisBracelet || isMoissaniteTennisBracelet || isCubanLinkBracelet)
      ? {
          ...product,
          id: `${product.id}-${selectedSize.replace(/[^a-zA-Z0-9]/g, '')}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedSize}, ${selectedChainLength})`,
          price: currentPrice
        }
      : isInfinityCubanBracelet
      ? {
          ...product,
          id: `${product.id}-${selectedChainLength.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedChainLength})`,
          price: currentPrice
        }
      : isTeardropNecklace
      ? {
          ...product,
          id: `${product.id}-${selectedSize.replace(/[^a-zA-Z0-9]/g, '')}`,
          name: `${product.name} (${selectedSize})`,
          price: currentPrice
        }
      : isCustomizableEarrings 
      ? { 
          ...product, 
          id: `${product.id}-${selectedSize.replace(/[^a-zA-Z0-9]/g, '')}-${selectedColor}${isSizedRing ? `-${selectedRingSize}` : ''}`,
          name: `${product.name} (${selectedSize}, ${selectedColor}${ringDetail})`,
          price: currentPrice
        }
      : product
    addToCart(itemToAdd)
    toast.success(`${itemToAdd.name} added to cart`)
  }

  const handleGalleryTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleGalleryTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || product.images.length <= 1) return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const deltaX = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        setActiveImage(prev => (prev === product.images.length - 1 ? 0 : prev + 1))
      } else {
        setActiveImage(prev => (prev === 0 ? product.images.length - 1 : prev - 1))
      }
    }
  }

  return (
    <div className="pt-28 md:pt-32 pb-20 md:pb-24">
      <div className="container mx-auto px-4 md:px-8">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-8 md:mb-12">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link to="/shop" className="hover:text-black transition-colors">Shop</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link to={`/shop?category=${product.category}`} className="hover:text-black transition-colors">{product.category}</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-32 items-start">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              onTouchStart={handleGalleryTouchStart}
              onTouchEnd={handleGalleryTouchEnd}
              className="relative aspect-square overflow-hidden bg-[#f8f8f8] group flex items-center justify-center touch-pan-y"
            >
              <img
                key={`${product.id}-${activeImage}`}
                src={getOptimizedImageUrl(product.images[activeImage] ?? product.images[0], 832)}
                alt={product.name}
                decoding="async"
                className="w-full h-full object-contain select-none"
                referrerPolicy="no-referrer"
              />
              
              {product.images.length > 1 && (
                <>
                  <button 
                    type="button"
                    aria-label="Previous product image"
                    onClick={() => setActiveImage(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 p-2.5 rounded-full shadow-sm opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button 
                    type="button"
                    aria-label="Next product image"
                    onClick={() => setActiveImage(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/95 p-2.5 rounded-full shadow-sm opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 sm:gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    "aspect-square overflow-hidden bg-gray-100 border-2 transition-colors rounded-sm cursor-pointer",
                    activeImage === idx ? "border-black" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={getOptimizedImageUrl(img, 200)} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400">{product.category}</h2>
                {product.isBestSeller && <Badge className="bg-black text-white rounded-none text-[10px]">Best Seller</Badge>}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 tracking-tight">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {currentPrice > 0 && (
                  <p className="text-2xl font-medium">${currentPrice.toLocaleString()} CAD</p>
                )}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-black text-black" />)}
                  <span className="text-[10px] uppercase tracking-widest font-bold ml-2">(12 Reviews)</span>
                </div>
              </div>
            </div>

            <div className="space-y-8 mb-12">
              {/* Color Options */}
              {(isCustomizableEarrings || isCrossNecklace || isStarStudChain || isTennisChain || isCubanChain || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) && !isTeardropNecklace && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">
                      Color: <span className="text-gray-500 font-normal">{selectedColor}</span>
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    {isBlackMoissaniteStuds ? (
                      /* Black Option */
                      <button
                        type="button"
                        onClick={() => handleColorSelect("Black")}
                        className={cn(
                          "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                          selectedColor === "Black" 
                            ? "ring-2 ring-black ring-offset-2 scale-105" 
                            : "ring-1 ring-transparent hover:ring-gray-300"
                        )}
                        title="Black"
                        aria-label="Black color option"
                      >
                        <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#111111] via-[#333333] to-[#050505] shadow-sm border border-neutral-700 block" />
                      </button>
                    ) : isStarStudChain ? (
                      <>
                        {/* Silver Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Silver")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Silver" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Silver"
                          aria-label="Silver color option"
                        >
                          <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#B8B8B8] via-[#F0F0F0] to-[#C8C8C8] shadow-sm border border-black/10 block" />
                        </button>

                        {/* Gold Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Gold")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Gold" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Gold"
                          aria-label="Gold color option"
                        >
                          <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#C5A059] via-[#F3E5AB] to-[#C5A059] shadow-sm border border-black/10 block" />
                        </button>

                        {/* Silver & Black Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Silver & Black")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Silver & Black" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Silver & Black"
                          aria-label="Silver and Black color option"
                        >
                          <span className="h-7 w-7 rounded-full overflow-hidden shadow-sm border border-black/15 flex -rotate-45">
                            <span className="w-1/2 h-full bg-gradient-to-b from-[#B8B8B8] via-[#F0F0F0] to-[#C8C8C8] block" />
                            <span className="w-1/2 h-full bg-gradient-to-b from-[#111111] via-[#333333] to-[#050505] block" />
                          </span>
                        </button>

                        {/* Black & Gold Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Black & Gold")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Black & Gold" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Black & Gold"
                          aria-label="Black and Gold color option"
                        >
                          <span className="h-7 w-7 rounded-full overflow-hidden shadow-sm border border-black/15 flex -rotate-45">
                            <span className="w-1/2 h-full bg-gradient-to-b from-[#111111] via-[#333333] to-[#050505] block" />
                            <span className="w-1/2 h-full bg-gradient-to-b from-[#C5A059] via-[#F3E5AB] to-[#C5A059] block" />
                          </span>
                        </button>
                      </>
                    ) : (isPrincessCutEarrings || isTripleRowRing || isCubanRing || isCrossRing) ? (
                      /* Silver Option Only */
                      <button
                        type="button"
                        onClick={() => handleColorSelect("Silver")}
                        className={cn(
                          "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                          selectedColor === "Silver" 
                            ? "ring-2 ring-black ring-offset-2 scale-105" 
                            : "ring-1 ring-transparent hover:ring-gray-300"
                        )}
                        title="Silver"
                        aria-label="Silver color option"
                      >
                        <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#B8B8B8] via-[#F0F0F0] to-[#C8C8C8] shadow-sm border border-black/10 block" />
                      </button>
                    ) : (
                      <>
                        {/* Gold Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Gold")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Gold" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Gold"
                          aria-label="Gold color option"
                        >
                          <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#C5A059] via-[#F3E5AB] to-[#C5A059] shadow-sm border border-black/10 block" />
                        </button>

                        {/* Silver Option */}
                        <button
                          type="button"
                          onClick={() => handleColorSelect("Silver")}
                          className={cn(
                            "group relative flex items-center justify-center p-0.5 rounded-full transition-all cursor-pointer",
                            selectedColor === "Silver" 
                              ? "ring-2 ring-black ring-offset-2 scale-105" 
                              : "ring-1 ring-transparent hover:ring-gray-300"
                          )}
                          title="Silver"
                          aria-label="Silver color option"
                        >
                          <span className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#B8B8B8] via-[#F0F0F0] to-[#C8C8C8] shadow-sm border border-black/10 block" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Material Options (Tennis Chain, Cuban Chain & Cross Link Chain) */}
              {(isTennisChain || isCubanChain || isCrossLinkChain) && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">
                      Material: <span className="text-gray-500 font-normal">{selectedMaterial}</span>
                    </h3>
                  </div>
                  <div className={cn("flex flex-wrap gap-2.5 sm:gap-3", isCubanChain ? "max-w-xs" : "max-w-md")}>
                    {(isCubanChain
                      ? cubanChainMaterials
                      : isCrossLinkChain
                      ? crossLinkChainMaterials
                      : tennisChainMaterials
                    ).map((material) => {
                      const isCZ = material.startsWith("CZ")
                      return (
                        <button
                          key={material}
                          type="button"
                          onClick={() => setSelectedMaterial(material)}
                          className={cn(
                            "flex-1 py-2.5 px-3 border text-xs font-semibold tracking-wider transition-all cursor-pointer text-center rounded-none flex flex-col items-center justify-center gap-0.5",
                            selectedMaterial === material
                              ? "border-black bg-black text-white shadow-sm"
                              : "border-gray-200 text-gray-800 bg-white hover:border-black/50"
                          )}
                        >
                          <span>{isCZ ? "CZ" : "Moissanite"}</span>
                          {(isCubanChain || isTennisChain || (isCrossLinkChain && isCZ)) && (
                            <span className={cn(
                              "text-[10px] font-normal tracking-normal",
                              selectedMaterial === material ? "text-gray-300" : "text-gray-500"
                            )}>
                              {isCubanChain
                                ? "doesn't pass diamond tester"
                                : isCrossLinkChain
                                ? "does not pass diamond test"
                                : isCZ
                                ? "Does not pass diamond tester"
                                : "$600 Base"}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Moissanite Size Options */}
              {(isCustomizableEarrings || isTennisChain || isBlackTennisChain || isBlackTennisBracelet || isMoissaniteTennisBracelet || isCubanLinkBracelet) && !isCrossRing && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">
                      {isTennisChain ? "Stone Size" : "Moissanite Size"}: <span className="text-gray-500 font-normal">{selectedSize}</span>
                    </h3>
                  </div>
                  <div className={cn("flex flex-wrap gap-2.5 sm:gap-3", (isTennisChain || isBlackTennisBracelet || isMoissaniteTennisBracelet) ? "max-w-md" : isBlackTennisChain ? "max-w-sm" : "max-w-xs")}>
                    {availableSizes.map((size) => {
                      const diff = sizePriceAdjustments[size] ?? 0
                      const isTennisCZ = isTennisChain && selectedMaterial === "CZ (Does not pass diamond tester)"
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            "flex-1 py-2.5 px-3 border text-xs font-semibold tracking-wider transition-all cursor-pointer text-center rounded-none flex flex-col items-center justify-center gap-0.5",
                            selectedSize === size
                              ? "border-black bg-black text-white shadow-sm"
                              : "border-gray-200 text-gray-800 bg-white hover:border-black/50"
                          )}
                        >
                          <span>{size}</span>
                          {!isBlackTennisBracelet && (
                            <span className={cn(
                              "text-[10px] font-normal tracking-normal",
                              selectedSize === size ? "text-gray-300" : "text-gray-500"
                            )}>
                              {isTennisCZ ? "Free" : diff === 0 ? "Base" : `+$${diff}`}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Chain / Bracelet Length */}
              {(isStarStudChain || isTennisChain || isCubanChain || isBlackTennisChain || isCrossLinkChain || isBlackTennisBracelet || isMoissaniteTennisBracelet || isInfinityCubanBracelet || isCubanLinkBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">
                      {(isBlackTennisBracelet || isMoissaniteTennisBracelet || isInfinityCubanBracelet || isCubanLinkBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) ? "Bracelet Length" : "Chain Length"}: <span className="text-gray-500 font-normal">{selectedChainLength}</span>
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 max-w-sm">
                    {activeChainLengths.map((length) => {
                      const diff = isCubanLinkBracelet
                        ? (cubanLinkBraceletLengthPriceAdjustments[length] ?? 0)
                        : isMoissaniteTennisBracelet
                        ? (moissaniteTennisBraceletLengthPriceAdjustments[length] ?? 0)
                        : (isBlackTennisBracelet || isInfinityCubanBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet)
                        ? (blackTennisBraceletLengthPriceAdjustments[length] ?? 0)
                        : isCrossLinkChain
                        ? (crossLinkChainLengthPriceAdjustments[length] ?? 0)
                        : isBlackTennisChain
                        ? (blackTennisChainLengthPriceAdjustments[length] ?? 0)
                        : isCubanChain
                        ? (cubanChainLengthPriceAdjustments[length] ?? 0)
                        : isStarStudChain
                        ? (chainLengthPriceAdjustments[length] ?? 0)
                        : 0
                      const isTennisCZ = isTennisChain && selectedMaterial === "CZ (Does not pass diamond tester)"
                      const isDisabledLength = isBlackTennisChain && selectedSize === "0.5 CT (5MM)" && length === '16"'
                      return (
                        <button
                          key={length}
                          type="button"
                          disabled={isDisabledLength}
                          onClick={() => {
                            if (!isDisabledLength) setSelectedChainLength(length)
                          }}
                          title={isDisabledLength ? '16" is unavailable with 0.5 CT (5MM)' : undefined}
                          className={cn(
                            "flex-1 py-2.5 px-3 border text-xs font-semibold tracking-wider transition-all text-center rounded-none flex flex-col items-center justify-center gap-0.5",
                            isDisabledLength
                              ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed opacity-60"
                              : selectedChainLength === length
                              ? "border-black bg-black text-white shadow-sm cursor-pointer"
                              : "border-gray-200 text-gray-800 bg-white hover:border-black/50 cursor-pointer"
                          )}
                        >
                          <span className={isDisabledLength ? "line-through" : undefined}>{length}</span>
                          {(isStarStudChain || isTennisCZ || isCubanChain || isBlackTennisChain || isCrossLinkChain || isBlackTennisBracelet || isMoissaniteTennisBracelet || isInfinityCubanBracelet || isCubanLinkBracelet || isMoissaniteCrossBracelet || isMoissaniteHeartBracelet) && (
                            <span className={cn(
                              "text-[10px] font-normal tracking-normal",
                              isDisabledLength
                                ? "text-gray-300"
                                : selectedChainLength === length
                                ? "text-gray-300"
                                : "text-gray-500"
                            )}>
                              {isDisabledLength ? "N/A" : isTennisCZ ? "Free" : diff === 0 ? "Base" : `+$${diff}`}
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Ring Size */}
              {isMoissaniteRing && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">
                      Ring Size: <span className="text-gray-500 font-normal">
                        {isSizedRing ? selectedRingSize : ringSizeLabel}
                      </span>
                    </h3>
                  </div>
                  {isSizedRing ? (
                    <div className="flex gap-2 max-w-xs">
                      {activeRingSizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedRingSize(size)}
                          className={cn(
                            "flex-1 py-2.5 px-3 border text-xs font-semibold tracking-wider transition-all cursor-pointer text-center rounded-none flex items-center justify-center",
                            selectedRingSize === size
                              ? "border-black bg-black text-white shadow-sm"
                              : "border-gray-200 text-gray-800 bg-white hover:border-black/50"
                          )}
                        >
                          <span>{size}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-3 max-w-xs">
                      <div className="flex-1 py-2.5 px-3 border border-black bg-black text-white text-xs font-semibold tracking-wider text-center flex items-center justify-center">
                        <span>{ringSizeLabel}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleAddToCart}
                  className="flex-grow bg-black text-white hover:bg-gray-900 rounded-none py-8 text-xs tracking-[0.2em] font-bold"
                >
                  ADD TO CART
                </Button>
              </div>
            </div>

            <Separator className="mb-8" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-gray-400" />
                <div className="text-[10px] uppercase tracking-widest font-bold">
                  <p>Cheap Shipping</p>
                  <p className="text-gray-400 font-normal normal-case">$10 CAD unless shipped to W-O</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-gray-400" />
                <div className="text-[10px] uppercase tracking-widest font-bold">
                  <p>30 Day Returns</p>
                  <p className="text-gray-400 font-normal">Hassle Free</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-gray-400" />
                <div className="text-[10px] uppercase tracking-widest font-bold">
                  <p>Secure Payment</p>
                  <p className="text-gray-400 font-normal">100% Protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="text-center mb-16">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-gray-400 mb-4">Complete the Look</h2>
              <h3 className="text-4xl font-serif">Related Pieces</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
