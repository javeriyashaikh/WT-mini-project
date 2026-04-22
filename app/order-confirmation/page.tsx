"use client"

import { useEffect, useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import Confetti from 'react-confetti'

function OrderConfirmationContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const [showConfetti, setShowConfetti] = useState(true)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    })
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {showConfetti && (
        <Confetti
          width={dimensions.width}
          height={dimensions.height}
          recycle={false}
          numberOfPieces={200}
          colors={['#C4A052', '#1a1a1a', '#f5f5f5', '#e5d5c0']}
        />
      )}

      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
          </motion.div>

          <h1 className="text-4xl font-serif font-semibold mb-4">
            Thank You for Your Order!
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your order has been placed successfully. We&apos;ll send you an email
            confirmation shortly.
          </p>

          {orderId && (
            <div className="inline-block px-6 py-3 bg-secondary rounded-lg mb-8">
              <p className="text-sm text-muted-foreground">Order Number</p>
              <p className="text-xl font-semibold">{orderId}</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="p-6 border rounded-lg">
              <Mail className="w-8 h-8 text-accent mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Order Confirmation</h3>
              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to your email address with
                order details.
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <Package className="w-8 h-8 text-accent mb-4 mx-auto" />
              <h3 className="font-semibold mb-2">Shipping Updates</h3>
              <p className="text-sm text-muted-foreground">
                You&apos;ll receive shipping updates via email as your order is
                processed and shipped.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/profile/orders">
                View Order Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </>
  )
}

export default function OrderConfirmationPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <OrderConfirmationContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
