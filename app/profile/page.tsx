"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  User,
  Package,
  Heart,
  MapPin,
  Settings,
  LogOut,
  ChevronRight,
  Edit,
  Plus,
  Trash2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Chatbot } from '@/components/chatbot'
import { ProductCard } from '@/components/product-card'
import { useStore, Address } from '@/lib/store'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'

const sidebarLinks = [
  { icon: User, label: 'Profile', value: 'profile' },
  { icon: Package, label: 'Orders', value: 'orders' },
  { icon: Heart, label: 'Wishlist', value: 'wishlist' },
  { icon: MapPin, label: 'Addresses', value: 'addresses' },
  { icon: Settings, label: 'Preferences', value: 'preferences' },
]

const stylePreferences = [
  'Minimal', 'Luxury', 'Bohemian', 'Classic', 'Trendy', 'Casual', 'Western', 'Ethnic'
]

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated, logout, wishlist, orders, setUser } = useStore()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [editedUser, setEditedUser] = useState(user)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push('/login')
    }
  }, [mounted, isAuthenticated, router])

  useEffect(() => {
    setEditedUser(user)
  }, [user])

  if (!mounted || !isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const handleSaveProfile = () => {
    if (editedUser) {
      setUser(editedUser)
      setIsEditing(false)
      toast({
        title: 'Profile updated',
        description: 'Your profile has been updated successfully.',
      })
    }
  }

  const handleLogout = () => {
    logout()
    toast({
      title: 'Logged out',
      description: 'You have been logged out successfully.',
    })
    router.push('/')
  }

  const togglePreference = (pref: string) => {
    if (!editedUser) return
    const prefs = editedUser.preferences || []
    const newPrefs = prefs.includes(pref)
      ? prefs.filter(p => p !== pref)
      : [...prefs, pref]
    setEditedUser({ ...editedUser, preferences: newPrefs })
  }

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered' as const,
      items: 3,
      total: 425.97,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200',
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      status: 'shipped' as const,
      items: 2,
      total: 279.98,
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=200',
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      status: 'processing' as const,
      items: 1,
      total: 189.99,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
      case 'shipped':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-secondary/30">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="bg-card rounded-lg p-6 border sticky top-32">
                {/* User Info */}
                <div className="text-center mb-6 pb-6 border-b">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-accent" />
                    )}
                  </div>
                  <h3 className="font-semibold">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>

                {/* Navigation */}
                <nav className="space-y-1">
                  {sidebarLinks.map((link) => (
                    <button
                      key={link.value}
                      onClick={() => setActiveTab(link.value)}
                      className={cn(
                        'w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors',
                        activeTab === link.value
                          ? 'bg-accent text-accent-foreground'
                          : 'hover:bg-secondary'
                      )}
                    >
                      <link.icon className="w-5 h-5" />
                      {link.label}
                    </button>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-lg p-6 border"
              >
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-serif font-semibold">
                        Personal Information
                      </h2>
                      {!isEditing ? (
                        <Button
                          variant="outline"
                          onClick={() => setIsEditing(true)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      ) : (
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setIsEditing(false)
                              setEditedUser(user)
                            }}
                          >
                            Cancel
                          </Button>
                          <Button onClick={handleSaveProfile}>Save</Button>
                        </div>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name
                        </label>
                        {isEditing ? (
                          <Input
                            value={editedUser?.name || ''}
                            onChange={(e) =>
                              setEditedUser(prev =>
                                prev ? { ...prev, name: e.target.value } : prev
                              )
                            }
                          />
                        ) : (
                          <p className="text-muted-foreground">{user.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email
                        </label>
                        <p className="text-muted-foreground">{user.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Phone
                        </label>
                        {isEditing ? (
                          <Input
                            value={editedUser?.phone || ''}
                            onChange={(e) =>
                              setEditedUser(prev =>
                                prev ? { ...prev, phone: e.target.value } : prev
                              )
                            }
                            placeholder="Add phone number"
                          />
                        ) : (
                          <p className="text-muted-foreground">
                            {user.phone || 'Not provided'}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                  <div>
                    <h2 className="text-2xl font-serif font-semibold mb-6">
                      Order History
                    </h2>
                    {mockOrders.length > 0 ? (
                      <div className="space-y-4">
                        {mockOrders.map((order) => (
                          <div
                            key={order.id}
                            className="flex items-center gap-4 p-4 border rounded-lg hover:bg-secondary/50 transition-colors"
                          >
                            <img
                              src={order.image}
                              alt="Order"
                              className="w-16 h-16 object-cover rounded"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium">{order.id}</span>
                                <span
                                  className={cn(
                                    'px-2 py-0.5 rounded-full text-xs capitalize',
                                    getStatusColor(order.status)
                                  )}
                                >
                                  {order.status}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {order.items} items | {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">
                                ${order.total.toFixed(2)}
                              </p>
                              <Link
                                href={`/profile/orders/${order.id}`}
                                className="text-sm text-accent hover:underline"
                              >
                                View Details
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="font-medium mb-2">No orders yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Start shopping to see your orders here.
                        </p>
                        <Button asChild>
                          <Link href="/shop">Shop Now</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <div>
                    <h2 className="text-2xl font-serif font-semibold mb-6">
                      My Wishlist ({wishlist.length})
                    </h2>
                    {wishlist.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {wishlist.map((product, index) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            index={index}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Heart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="font-medium mb-2">Your wishlist is empty</h3>
                        <p className="text-muted-foreground mb-4">
                          Save your favorite items to see them here.
                        </p>
                        <Button asChild>
                          <Link href="/shop">Explore Products</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                {/* Addresses Tab */}
                {activeTab === 'addresses' && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-serif font-semibold">
                        Saved Addresses
                      </h2>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Address
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add New Address</DialogTitle>
                          </DialogHeader>
                          <form className="space-y-4 mt-4">
                            <Input placeholder="Address Label (e.g., Home, Office)" />
                            <Input placeholder="Street Address" />
                            <div className="grid grid-cols-2 gap-4">
                              <Input placeholder="City" />
                              <Input placeholder="State" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <Input placeholder="ZIP Code" />
                              <Input placeholder="Country" />
                            </div>
                            <Button className="w-full">Save Address</Button>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>

                    {user.addresses && user.addresses.length > 0 ? (
                      <div className="grid md:grid-cols-2 gap-4">
                        {user.addresses.map((address) => (
                          <div
                            key={address.id}
                            className={cn(
                              'p-4 border rounded-lg relative',
                              address.isDefault && 'border-accent'
                            )}
                          >
                            {address.isDefault && (
                              <span className="absolute top-2 right-2 px-2 py-0.5 bg-accent text-accent-foreground text-xs rounded">
                                Default
                              </span>
                            )}
                            <h4 className="font-medium mb-2">{address.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {address.street}
                              <br />
                              {address.city}, {address.state} {address.zip}
                              <br />
                              {address.country}
                            </p>
                            <div className="flex gap-2 mt-4">
                              <Button variant="outline" size="sm">
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <MapPin className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="font-medium mb-2">No addresses saved</h3>
                        <p className="text-muted-foreground">
                          Add an address for faster checkout.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Preferences Tab */}
                {activeTab === 'preferences' && (
                  <div>
                    <h2 className="text-2xl font-serif font-semibold mb-6">
                      Style Preferences
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Select your style preferences to get personalized recommendations.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {stylePreferences.map((pref) => (
                        <button
                          key={pref}
                          onClick={() => togglePreference(pref)}
                          className={cn(
                            'px-4 py-2 rounded-full border text-sm transition-colors',
                            editedUser?.preferences?.includes(pref)
                              ? 'bg-accent text-accent-foreground border-accent'
                              : 'hover:border-accent'
                          )}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                    <Button onClick={handleSaveProfile} className="mt-8">
                      Save Preferences
                    </Button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
