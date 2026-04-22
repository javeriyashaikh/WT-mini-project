"use client"

import { useState, use } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Star,
  Truck,
  Shield,
  RefreshCw,
  ChevronRight,
  ZoomIn,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Chatbot } from '@/components/chatbot'
import { ProductCard } from '@/components/product-card'
import { getProductById, getRecommendedProducts } from '@/lib/products'
import { useStore } from '@/lib/store'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

const reviews = [
  {
    id: '1',
    name: 'Sarah M.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
    date: '2 weeks ago',
    title: 'Absolutely love it!',
    text: 'The quality exceeded my expectations. Perfect fit and the material feels luxurious. Will definitely be ordering more!',
    helpful: 24,
  },
  {
    id: '2',
    name: 'Jessica L.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 5,
    date: '1 month ago',
    title: 'Best purchase ever',
    text: 'I have been searching for something like this for ages. The color is exactly as shown and shipping was super fast.',
    helpful: 18,
  },
  {
    id: '3',
    name: 'Amanda K.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100',
    rating: 4,
    date: '1 month ago',
    title: 'Great quality',
    text: 'Very happy with the purchase. Took off one star because sizing runs slightly small, but otherwise perfect.',
    helpful: 12,
  },
]

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params)
  const product = getProductById(id)
  
  if (!product) {
    notFound()
  }

  const recommendedProducts = getRecommendedProducts(id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '')
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '')
  const [quantity, setQuantity] = useState(1)
  const [isZoomed, setIsZoomed] = useState(false)
  
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const { toast } = useToast()
  const inWishlist = isInWishlist(product.id)

  const images = product.images || [product.image]

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedSize)
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    })
  }

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
      toast({
        title: 'Removed from wishlist',
        description: `${product.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist(product)
      toast({
        title: 'Added to wishlist',
        description: `${product.name} has been added to your wishlist.`,
      })
    }
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-secondary/50 py-4">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-muted-foreground hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
              <Link href="/shop" className="text-muted-foreground hover:text-foreground">
                Shop
              </Link>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
              <Link
                href={`/shop?category=${product.category.toLowerCase().replace(' ', '-')}`}
                className="text-muted-foreground hover:text-foreground"
              >
                {product.category}
              </Link>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
              <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div
                className="relative aspect-[3/4] rounded-lg overflow-hidden bg-secondary cursor-zoom-in"
                onClick={() => setIsZoomed(true)}
              >
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  className="absolute bottom-4 right-4 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center"
                  aria-label="Zoom image"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                {discount > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-destructive text-destructive-foreground text-sm font-medium rounded">
                    -{discount}% OFF
                  </span>
                )}
              </motion.div>

              {/* Thumbnail Gallery */}
              {images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        'relative w-20 h-24 rounded-lg overflow-hidden shrink-0 border-2 transition-colors',
                        selectedImage === index
                          ? 'border-accent'
                          : 'border-transparent hover:border-border'
                      )}
                    >
                      <img
                        src={img}
                        alt={`${product.name} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="lg:pl-8">
              <div className="sticky top-32">
                <span className="text-accent text-sm font-medium uppercase tracking-wider">
                  {product.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-serif font-semibold mt-2 mb-4">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          'w-5 h-5',
                          i < Math.floor(product.rating)
                            ? 'text-accent fill-accent'
                            : 'text-muted-foreground'
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-3xl font-semibold text-accent">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-muted-foreground line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                      <span className="text-sm text-destructive font-medium">
                        Save ${(product.originalPrice - product.price).toFixed(2)}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {product.description}
                </p>

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">
                      Color: <span className="text-muted-foreground">{selectedColor}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={cn(
                            'px-4 py-2 rounded-lg border text-sm transition-colors',
                            selectedColor === color
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border hover:border-accent'
                          )}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-3">
                      Size: <span className="text-muted-foreground">{selectedSize}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            'w-12 h-12 rounded-lg border text-sm font-medium transition-colors',
                            selectedSize === size
                              ? 'border-accent bg-accent text-accent-foreground'
                              : 'border-border hover:border-accent'
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                <div className="mb-8">
                  <label className="block text-sm font-medium mb-3">Quantity</label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-secondary transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:bg-secondary transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mb-8">
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                  >
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={handleToggleWishlist}
                    className={cn(inWishlist && 'text-red-500 border-red-500')}
                  >
                    <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
                  </Button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-secondary/50 rounded-lg">
                  <div className="text-center">
                    <Truck className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-xs">Free Shipping</p>
                  </div>
                  <div className="text-center">
                    <Shield className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-xs">Secure Payment</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-xs">30-Day Returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-16">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger
                  value="description"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-4"
                >
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-4"
                >
                  Reviews ({product.reviews})
                </TabsTrigger>
                <TabsTrigger
                  value="shipping"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent px-6 py-4"
                >
                  Shipping & Returns
                </TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="pt-8">
                <div className="prose max-w-none">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <h4 className="font-semibold mt-6 mb-3">Features:</h4>
                  <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                    <li>Premium quality materials</li>
                    <li>Designed for comfort and style</li>
                    <li>Easy care instructions</li>
                    <li>Versatile for multiple occasions</li>
                  </ul>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="pt-8">
                <div className="space-y-8">
                  {/* Review Summary */}
                  <div className="flex flex-col md:flex-row gap-8 p-6 bg-secondary/50 rounded-lg">
                    <div className="text-center md:pr-8 md:border-r">
                      <div className="text-5xl font-bold text-accent mb-2">
                        {product.rating}
                      </div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'w-5 h-5',
                              i < Math.floor(product.rating)
                                ? 'text-accent fill-accent'
                                : 'text-muted-foreground'
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Based on {product.reviews} reviews
                      </p>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[5, 4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-sm w-8">{stars}</span>
                          <Star className="w-4 h-4 text-accent fill-accent" />
                          <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{
                                width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 10 : 0}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Individual Reviews */}
                  <div className="space-y-6">
                    {reviews.map((review) => (
                      <div key={review.id} className="border-b pb-6">
                        <div className="flex items-start gap-4">
                          <img
                            src={review.avatar}
                            alt={review.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium">{review.name}</span>
                              <span className="text-sm text-muted-foreground">
                                {review.date}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 mb-3">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    'w-4 h-4',
                                    i < review.rating
                                      ? 'text-accent fill-accent'
                                      : 'text-muted-foreground'
                                  )}
                                />
                              ))}
                            </div>
                            <h4 className="font-medium mb-2">{review.title}</h4>
                            <p className="text-muted-foreground text-sm">
                              {review.text}
                            </p>
                            <button className="text-sm text-accent mt-3 hover:underline">
                              Helpful ({review.helpful})
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="shipping" className="pt-8">
                <div className="space-y-6 text-muted-foreground">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Shipping Information
                    </h4>
                    <ul className="space-y-2">
                      <li>Free standard shipping on orders over $150</li>
                      <li>Express shipping available ($15)</li>
                      <li>International shipping starts at $25</li>
                      <li>Processing time: 1-2 business days</li>
                      <li>Delivery time: 3-7 business days</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      Return Policy
                    </h4>
                    <ul className="space-y-2">
                      <li>30-day hassle-free returns</li>
                      <li>Items must be unworn with tags attached</li>
                      <li>Hair extensions are non-returnable for hygiene reasons</li>
                      <li>Free return shipping on defective items</li>
                    </ul>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Recommended Products */}
          <section className="mt-20">
            <h2 className="text-2xl font-serif font-semibold mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {recommendedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>
        </div>

        {/* Image Zoom Modal */}
        <AnimatePresence>
          {isZoomed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setIsZoomed(false)}
            >
              <button
                className="absolute top-6 right-6 p-2 bg-card rounded-full"
                aria-label="Close zoom"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="max-w-full max-h-[90vh] object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
