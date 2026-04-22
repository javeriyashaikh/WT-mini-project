"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Chatbot } from '@/components/chatbot'
import { useStore } from '@/lib/store'
import { useToast } from '@/hooks/use-toast'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore()
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleAddToCart = (product: typeof wishlist[0]) => {
    addToCart(product)
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    })
  }

  const handleRemove = (product: typeof wishlist[0]) => {
    removeFromWishlist(product.id)
    toast({
      title: 'Removed from wishlist',
      description: `${product.name} has been removed from your wishlist.`,
    })
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl font-serif font-semibold mb-2">
              My Wishlist
            </h1>
            <p className="text-muted-foreground mb-8">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
            </p>

            {wishlist.length > 0 ? (
              <div className="grid gap-6">
                {wishlist.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col md:flex-row items-start gap-6 p-6 border rounded-lg bg-card"
                  >
                    <Link href={`/product/${product.id}`} className="shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full md:w-40 h-48 md:h-48 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link href={`/product/${product.id}`}>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">
                          {product.category}
                        </span>
                        <h3 className="text-lg font-semibold mt-1 hover:text-accent transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-baseline gap-3 mt-4">
                        <span className="text-xl font-semibold text-accent">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-muted-foreground line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-6">
                        <Button
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.inStock}
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleRemove(product)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                  <Heart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-serif font-semibold mb-2">
                  Your wishlist is empty
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Save your favorite items here by clicking the heart icon on any product.
                </p>
                <Button asChild size="lg">
                  <Link href="/shop">Start Shopping</Link>
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
