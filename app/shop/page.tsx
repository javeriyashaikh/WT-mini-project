"use client"

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Filter, SlidersHorizontal, Grid3X3, LayoutGrid, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Chatbot } from '@/components/chatbot'
import { ProductCard } from '@/components/product-card'
import { products, categories } from '@/lib/products'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

const ratingOptions = [5, 4, 3, 2, 1]

export default function ShopPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const tagParam = searchParams.get('tag')

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryParam ? [categoryParam] : []
  )
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])
  const [sortBy, setSortBy] = useState('featured')
  const [gridCols, setGridCols] = useState(4)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    if (categoryParam) {
      const catName = categories.find(c => c.id === categoryParam)?.name
      if (catName) {
        setSelectedCategories([catName])
      }
    }
  }, [categoryParam])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Filter by category
    if (selectedCategories.length > 0) {
      result = result.filter(p => 
        selectedCategories.some(cat => 
          p.category.toLowerCase() === cat.toLowerCase()
        )
      )
    }

    // Filter by tag
    if (tagParam) {
      result = result.filter(p => p.tags?.includes(tagParam))
    }

    // Filter by price
    result = result.filter(
      p => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Filter by rating
    if (selectedRatings.length > 0) {
      result = result.filter(p =>
        selectedRatings.some(r => Math.floor(p.rating) >= r)
      )
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        result = result.filter(p => p.tags?.includes('new')).concat(
          result.filter(p => !p.tags?.includes('new'))
        )
        break
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
    }

    return result
  }, [selectedCategories, priceRange, selectedRatings, sortBy, tagParam])

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  const toggleRating = (rating: number) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setPriceRange([0, 500])
    setSelectedRatings([])
  }

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 500 ||
    selectedRatings.length > 0

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h4 className="font-semibold mb-4 flex items-center justify-between">
          Categories
          <ChevronDown className="w-4 h-4" />
        </h4>
        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex items-center gap-3 cursor-pointer"
            >
              <Checkbox
                checked={selectedCategories.includes(category.name)}
                onCheckedChange={() => toggleCategory(category.name)}
              />
              <span className="text-sm">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold mb-4">Price Range</h4>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={500}
          step={10}
          className="mb-4"
        />
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-xs text-muted-foreground">Min</label>
            <Input
              type="number"
              value={priceRange[0]}
              onChange={(e) =>
                setPriceRange([Number(e.target.value), priceRange[1]])
              }
              className="mt-1"
            />
          </div>
          <span className="text-muted-foreground mt-4">-</span>
          <div className="flex-1">
            <label className="text-xs text-muted-foreground">Max</label>
            <Input
              type="number"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], Number(e.target.value)])
              }
              className="mt-1"
            />
          </div>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-semibold mb-4">Customer Rating</h4>
        <div className="space-y-3">
          {ratingOptions.map((rating) => (
            <label
              key={rating}
              className="flex items-center gap-3 cursor-pointer"
            >
              <Checkbox
                checked={selectedRatings.includes(rating)}
                onCheckedChange={() => toggleRating(rating)}
              />
              <span className="text-sm flex items-center gap-1">
                {rating}+ stars
              </span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full"
        >
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Banner */}
        <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600"
              alt="Shop banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/70" />
          </div>
          <div className="relative z-10 text-center text-primary-foreground">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-semibold mb-4"
            >
              {categoryParam
                ? categories.find(c => c.id === categoryParam)?.name || 'Shop'
                : tagParam
                ? `${tagParam.charAt(0).toUpperCase() + tagParam.slice(1)} Products`
                : 'Shop All'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-primary-foreground/80"
            >
              Discover our curated collection of luxury fashion
            </motion.p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-32">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Filters</h3>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-accent hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <FilterContent />
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b">
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden">
                        <Filter className="w-4 h-4 mr-2" />
                        Filters
                        {hasActiveFilters && (
                          <span className="ml-2 w-5 h-5 bg-accent text-accent-foreground rounded-full text-xs flex items-center justify-center">
                            {selectedCategories.length + selectedRatings.length}
                          </span>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {filteredProducts.length}
                    </span>{' '}
                    products
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                      <SlidersHorizontal className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Grid Toggle */}
                  <div className="hidden md:flex items-center gap-1 border rounded-lg p-1">
                    <button
                      onClick={() => setGridCols(3)}
                      className={`p-1.5 rounded ${
                        gridCols === 3 ? 'bg-secondary' : ''
                      }`}
                      aria-label="3 column grid"
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setGridCols(4)}
                      className={`p-1.5 rounded ${
                        gridCols === 4 ? 'bg-secondary' : ''
                      }`}
                      aria-label="4 column grid"
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm"
                    >
                      {cat}
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {(priceRange[0] > 0 || priceRange[1] < 500) && (
                    <button
                      onClick={() => setPriceRange([0, 500])}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm"
                    >
                      ${priceRange[0]} - ${priceRange[1]}
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {selectedRatings.map((rating) => (
                    <button
                      key={rating}
                      onClick={() => toggleRating(rating)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-secondary rounded-full text-sm"
                    >
                      {rating}+ stars
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div
                  className={`grid grid-cols-2 gap-6 ${
                    gridCols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'
                  }`}
                >
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-lg text-muted-foreground mb-4">
                    No products found matching your filters.
                  </p>
                  <Button onClick={clearFilters}>Clear Filters</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
