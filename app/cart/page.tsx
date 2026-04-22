"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  Minus,
  Plus,
  Trash2,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Chatbot } from '@/components/chatbot'
import { useStore } from '@/lib/store'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

const coupons: Record<string, number> = {
  VELOURA20: 20,
  WELCOME10: 10,
  FASHION15: 15,
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useStore()
  const { toast } = useToast()
  const [mounted, setMounted] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleApplyCoupon = () => {
    const discount = coupons[couponCode.toUpperCase()]
    if (discount) {
      setAppliedCoupon({ code: couponCode.toUpperCase(), discount })
      setCouponCode('')
      toast({
        title: 'Coupon applied!',
        description: `You got ${discount}% off your order.`,
      })
    } else {
      toast({
        title: 'Invalid coupon',
        description: 'Please enter a valid coupon code.',
        variant: 'destructive',
      })
    }
  }

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null)
    toast({
      title: 'Coupon removed',
      description: 'The coupon has been removed from your order.',
    })
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const subtotal = getCartTotal()
  const discountAmount = appliedCoupon ? (subtotal * appliedCoupon.discount) / 100 : 0
  const shipping = subtotal > 150 ? 0 : 15
  const total = subtotal - discountAmount + shipping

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
              Shopping Cart
            </h1>
            <p className="text-muted-foreground mb-8">
              {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </p>

            {cart.length > 0 ? (
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1">
                  <div className="space-y-4">
                    <AnimatePresence>
                      {cart.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="flex gap-4 p-4 border rounded-lg bg-card"
                        >
                          <Link
                            href={`/product/${item.id}`}
                            className="shrink-0"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-24 h-32 object-cover rounded-lg"
                            />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link href={`/product/${item.id}`}>
                              <h3 className="font-semibold hover:text-accent transition-colors line-clamp-1">
                                {item.name}
                              </h3>
                            </Link>
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.category}
                            </p>
                            {(item.selectedColor || item.selectedSize) && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {item.selectedColor && `Color: ${item.selectedColor}`}
                                {item.selectedColor && item.selectedSize && ' | '}
                                {item.selectedSize && `Size: ${item.selectedSize}`}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-1 border rounded-lg">
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                  }
                                  className="p-2 hover:bg-secondary transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-10 text-center text-sm font-medium">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  className="p-2 hover:bg-secondary transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="font-semibold text-accent">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                                <button
                                  onClick={() => {
                                    removeFromCart(item.id)
                                    toast({
                                      title: 'Item removed',
                                      description: `${item.name} has been removed from your cart.`,
                                    })
                                  }}
                                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="flex justify-between items-center mt-6 pt-6 border-t">
                    <Button
                      variant="outline"
                      onClick={() => {
                        clearCart()
                        toast({
                          title: 'Cart cleared',
                          description: 'All items have been removed from your cart.',
                        })
                      }}
                    >
                      Clear Cart
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/shop">Continue Shopping</Link>
                    </Button>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="lg:w-96">
                  <div className="bg-card border rounded-lg p-6 sticky top-32">
                    <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

                    {/* Coupon Input */}
                    <div className="mb-6">
                      {appliedCoupon ? (
                        <div className="flex items-center justify-between p-3 bg-accent/10 border border-accent/20 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-accent" />
                            <span className="font-medium">{appliedCoupon.code}</span>
                            <span className="text-sm text-muted-foreground">
                              (-{appliedCoupon.discount}%)
                            </span>
                          </div>
                          <button
                            onClick={handleRemoveCoupon}
                            className="text-sm text-accent hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Input
                            placeholder="Enter coupon code"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                          />
                          <Button variant="outline" onClick={handleApplyCoupon}>
                            Apply
                          </Button>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3 pb-6 border-b">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      {appliedCoupon && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Discount ({appliedCoupon.discount}%)</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>
                          {shipping === 0 ? (
                            <span className="text-green-600">Free</span>
                          ) : (
                            `$${shipping.toFixed(2)}`
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-between py-6 border-b">
                      <span className="font-semibold">Total</span>
                      <span className="text-xl font-semibold text-accent">
                        ${total.toFixed(2)}
                      </span>
                    </div>

                    {subtotal < 150 && (
                      <p className="text-sm text-muted-foreground mt-4 mb-6">
                        Add ${(150 - subtotal).toFixed(2)} more for free shipping!
                      </p>
                    )}

                    <Button asChild className="w-full" size="lg">
                      <Link href="/checkout">
                        Proceed to Checkout
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>

                    {/* Trust Badges */}
                    <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Truck className="w-4 h-4" />
                        Fast Delivery
                      </div>
                      <div className="flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" />
                        Secure Checkout
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-serif font-semibold mb-2">
                  Your cart is empty
                </h2>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Looks like you have not added anything to your cart yet.
                  Start shopping to fill it up!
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
