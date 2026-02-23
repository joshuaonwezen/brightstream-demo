---
name: e-commerce-ux
description: Create high-converting e-commerce experiences including product listing pages (PLP), product detail pages (PDP), shopping carts, checkout flows, and order management. Use when building online stores, marketplaces, product catalogs, or any shopping-related UI. Includes trust signals, mobile commerce patterns, and conversion optimization.
---

# E-Commerce UX

Build e-commerce experiences that convert browsers into buyers with proven patterns and trust-building design.

## Product Listing Page (PLP)

### Complete PLP Layout
```tsx
<div className="max-w-7xl mx-auto px-4 py-8">
  {/* Breadcrumb */}
  <Breadcrumb items={[
    { label: 'Home', href: '/' },
    { label: 'Clothing', href: '/clothing' },
    { label: 'T-Shirts', href: '/clothing/t-shirts' },
  ]} />

  {/* Header */}
  <div className="mt-6">
    <h1 className="text-2xl font-bold text-neutral-900">T-Shirts</h1>
    <p className="text-neutral-500 mt-1">124 products</p>
  </div>

  {/* Filters + Sort bar */}
  <div className="flex items-center justify-between mt-6 pb-4 border-b border-neutral-200">
    <div className="flex items-center gap-4">
      <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-700 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50">
        <FilterIcon className="h-4 w-4" />
        Filters
        {activeFilters > 0 && (
          <span className="px-1.5 py-0.5 text-xs font-semibold text-white bg-primary-600 rounded-full">
            {activeFilters}
          </span>
        )}
      </button>
      {/* Active filter chips */}
      {activeFilters > 0 && (
        <div className="flex items-center gap-2">
          <FilterChip label="Size: M" onRemove={() => {}} />
          <FilterChip label="Color: Black" onRemove={() => {}} />
          <button className="text-sm text-neutral-500 hover:text-neutral-700">
            Clear all
          </button>
        </div>
      )}
    </div>
    <Select
      value={sortBy}
      onChange={setSortBy}
      options={[
        { value: 'featured', label: 'Featured' },
        { value: 'newest', label: 'Newest' },
        { value: 'price-asc', label: 'Price: Low to High' },
        { value: 'price-desc', label: 'Price: High to Low' },
        { value: 'rating', label: 'Top Rated' },
      ]}
    />
  </div>

  {/* Product grid */}
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mt-6">
    {products.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>

  {/* Load more / Pagination */}
  <div className="mt-12 text-center">
    <button className="px-8 py-3 text-sm font-medium text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50">
      Load more products
    </button>
    <p className="text-sm text-neutral-500 mt-2">Showing 24 of 124 products</p>
  </div>
</div>
```

### Product Card
```tsx
function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      {/* Image container */}
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="px-2 py-1 text-xs font-semibold text-white bg-neutral-900 rounded">
              New
            </span>
          )}
          {product.discount && (
            <span className="px-2 py-1 text-xs font-semibold text-white bg-error-500 rounded">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-neutral-50">
            <HeartIcon className="h-5 w-5 text-neutral-600" />
          </button>
        </div>

        {/* Quick add */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-full py-2.5 text-sm font-medium text-white bg-neutral-900 rounded-lg hover:bg-neutral-800">
            Quick add
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="mt-3">
        <p className="text-xs text-neutral-500">{product.brand}</p>
        <h3 className="text-sm font-medium text-neutral-900 mt-0.5 line-clamp-2">
          <a href={`/products/${product.slug}`} className="hover:underline">
            {product.name}
          </a>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={cn(
                  'h-3.5 w-3.5',
                  i < Math.floor(product.rating)
                    ? 'text-amber-400 fill-current'
                    : 'text-neutral-300'
                )}
              />
            ))}
          </div>
          <span className="text-xs text-neutral-500">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-semibold text-neutral-900">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-neutral-500 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Color swatches */}
        {product.colors && (
          <div className="flex items-center gap-1 mt-2">
            {product.colors.slice(0, 4).map(color => (
              <button
                key={color}
                className="h-4 w-4 rounded-full border border-neutral-200"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-neutral-500">+{product.colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
```

## Product Detail Page (PDP)

### Complete PDP Layout
```tsx
<div className="max-w-7xl mx-auto px-4 py-8">
  <Breadcrumb items={breadcrumbs} />

  <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mt-6">
    {/* Image gallery */}
    <div className="space-y-4">
      {/* Main image */}
      <div className="aspect-square rounded-xl overflow-hidden bg-neutral-100">
        <img
          src={selectedImage}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {product.images.map((image, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(image)}
            className={cn(
              'shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2',
              selectedImage === image ? 'border-primary-600' : 'border-transparent'
            )}
          >
            <img src={image} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>

    {/* Product info */}
    <div>
      <p className="text-sm text-neutral-500">{product.brand}</p>
      <h1 className="text-2xl font-bold text-neutral-900 mt-1">{product.name}</h1>

      {/* Rating + reviews */}
      <div className="flex items-center gap-3 mt-3">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <StarIcon
              key={i}
              className={cn(
                'h-5 w-5',
                i < Math.floor(product.rating)
                  ? 'text-amber-400 fill-current'
                  : 'text-neutral-300'
              )}
            />
          ))}
        </div>
        <a href="#reviews" className="text-sm text-neutral-500 hover:text-neutral-700">
          {product.reviewCount} reviews
        </a>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 mt-4">
        <span className="text-2xl font-bold text-neutral-900">${product.price}</span>
        {product.originalPrice && (
          <>
            <span className="text-lg text-neutral-500 line-through">
              ${product.originalPrice}
            </span>
            <span className="px-2 py-1 text-sm font-semibold text-error-600 bg-error-50 rounded">
              Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          </>
        )}
      </div>

      {/* Variants */}
      <div className="mt-6 space-y-6">
        {/* Color selector */}
        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-neutral-900">Color</span>
            <span className="text-sm text-neutral-500">{selectedColor}</span>
          </div>
          <div className="flex gap-2 mt-2">
            {product.colors.map(color => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={cn(
                  'w-10 h-10 rounded-full border-2',
                  selectedColor === color.name
                    ? 'border-primary-600 ring-2 ring-primary-600 ring-offset-2'
                    : 'border-neutral-200'
                )}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Size selector */}
        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-neutral-900">Size</span>
            <button className="text-sm text-primary-600 hover:text-primary-700">
              Size guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {product.sizes.map(size => (
              <button
                key={size.name}
                onClick={() => setSelectedSize(size.name)}
                disabled={!size.available}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg border',
                  selectedSize === size.name
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : size.available
                      ? 'border-neutral-300 text-neutral-700 hover:border-neutral-400'
                      : 'border-neutral-200 text-neutral-400 cursor-not-allowed line-through'
                )}
              >
                {size.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add to cart */}
      <div className="flex gap-3 mt-8">
        <button className="flex-1 py-4 text-base font-semibold text-white bg-neutral-900 rounded-xl hover:bg-neutral-800">
          Add to cart
        </button>
        <button className="p-4 border border-neutral-300 rounded-xl hover:bg-neutral-50">
          <HeartIcon className="h-6 w-6 text-neutral-600" />
        </button>
      </div>

      {/* Trust signals */}
      <div className="grid grid-cols-2 gap-4 mt-6 p-4 bg-neutral-50 rounded-xl">
        <div className="flex items-center gap-3">
          <TruckIcon className="h-5 w-5 text-neutral-600" />
          <span className="text-sm text-neutral-700">Free shipping over $50</span>
        </div>
        <div className="flex items-center gap-3">
          <RefreshIcon className="h-5 w-5 text-neutral-600" />
          <span className="text-sm text-neutral-700">30-day returns</span>
        </div>
        <div className="flex items-center gap-3">
          <ShieldIcon className="h-5 w-5 text-neutral-600" />
          <span className="text-sm text-neutral-700">Secure checkout</span>
        </div>
        <div className="flex items-center gap-3">
          <ChatIcon className="h-5 w-5 text-neutral-600" />
          <span className="text-sm text-neutral-700">24/7 support</span>
        </div>
      </div>

      {/* Description accordion */}
      <div className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
        <Accordion title="Description">
          <p className="text-sm text-neutral-600 leading-relaxed">
            {product.description}
          </p>
        </Accordion>
        <Accordion title="Features">
          <ul className="space-y-2">
            {product.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-neutral-600">
                <CheckIcon className="h-4 w-4 text-primary-600" />
                {f}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Shipping & Returns">
          {/* Shipping info */}
        </Accordion>
      </div>
    </div>
  </div>

  {/* Reviews section */}
  <section id="reviews" className="mt-16">
    <ReviewsSection product={product} />
  </section>

  {/* Related products */}
  <section className="mt-16">
    <h2 className="text-xl font-bold text-neutral-900">You may also like</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-6">
      {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </section>
</div>
```

## Shopping Cart

### Cart Slide-Over
```tsx
function CartSlideOver({ open, onClose }: CartSlideOverProps) {
  return (
    <div className={cn('fixed inset-0 z-50', open ? '' : 'pointer-events-none')}>
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />

      {/* Panel */}
      <div className={cn(
        'absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transition-transform',
        open ? 'translate-x-0' : 'translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <h2 className="text-lg font-semibold text-neutral-900">
            Shopping cart ({cart.items.length})
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-lg">
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBagIcon className="h-12 w-12 text-neutral-300 mx-auto" />
              <p className="text-neutral-500 mt-4">Your cart is empty</p>
              <button
                onClick={onClose}
                className="mt-4 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {cart.items.map(item => (
                <li key={item.id} className="py-4">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover bg-neutral-100"
                    />
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-neutral-900">{item.name}</h3>
                      <p className="text-sm text-neutral-500">{item.variant}</p>
                      <div className="flex items-center justify-between mt-2">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(q) => updateQuantity(item.id, q)}
                        />
                        <span className="text-sm font-medium text-neutral-900">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-neutral-400 hover:text-neutral-600"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-neutral-200 px-6 py-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-neutral-900">Subtotal</span>
              <span className="text-base font-semibold text-neutral-900">${cart.subtotal}</span>
            </div>
            <p className="text-sm text-neutral-500">
              Shipping and taxes calculated at checkout
            </p>
            <button className="w-full py-4 text-base font-semibold text-white bg-neutral-900 rounded-xl hover:bg-neutral-800">
              Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 text-sm font-medium text-neutral-600 hover:text-neutral-900"
            >
              Continue shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
```

## Checkout Flow

### Checkout Page
```tsx
<div className="min-h-screen bg-neutral-50">
  <div className="max-w-7xl mx-auto px-4 py-8">
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
      {/* Checkout form */}
      <div className="order-2 lg:order-1">
        {/* Progress steps */}
        <div className="flex items-center gap-4 mb-8">
          <Step number={1} label="Information" active={step === 1} completed={step > 1} />
          <div className="flex-1 h-px bg-neutral-200" />
          <Step number={2} label="Shipping" active={step === 2} completed={step > 2} />
          <div className="flex-1 h-px bg-neutral-200" />
          <Step number={3} label="Payment" active={step === 3} completed={step > 3} />
        </div>

        {/* Step content */}
        {step === 1 && <ContactInformationStep />}
        {step === 2 && <ShippingStep />}
        {step === 3 && <PaymentStep />}
      </div>

      {/* Order summary */}
      <div className="order-1 lg:order-2">
        <div className="bg-white rounded-xl border border-neutral-200 p-6 lg:sticky lg:top-8">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">Order summary</h2>

          {/* Items */}
          <ul className="divide-y divide-neutral-200">
            {cart.items.map(item => (
              <li key={item.id} className="py-4 flex gap-4">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-lg object-cover bg-neutral-100"
                  />
                  <span className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center text-xs font-medium text-white bg-neutral-500 rounded-full">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-neutral-900">{item.name}</h3>
                  <p className="text-sm text-neutral-500">{item.variant}</p>
                </div>
                <span className="text-sm font-medium text-neutral-900">
                  ${item.price * item.quantity}
                </span>
              </li>
            ))}
          </ul>

          {/* Discount code */}
          <div className="mt-4 pt-4 border-t border-neutral-200">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Discount code"
                className="flex-1 px-3 py-2 text-sm border border-neutral-300 rounded-lg"
              />
              <button className="px-4 py-2 text-sm font-medium text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-50">
                Apply
              </button>
            </div>
          </div>

          {/* Totals */}
          <div className="mt-4 pt-4 border-t border-neutral-200 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Subtotal</span>
              <span className="text-neutral-900">${cart.subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Shipping</span>
              <span className="text-neutral-900">{shipping || 'Calculated at next step'}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-600">Taxes</span>
              <span className="text-neutral-900">${taxes}</span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <span className="text-base font-semibold text-neutral-900">Total</span>
              <span className="text-xl font-bold text-neutral-900">${total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

## Trust Signals

Essential trust elements for e-commerce:

```tsx
// Security badges in footer
<div className="flex items-center justify-center gap-6 py-8 border-t border-neutral-200">
  <img src="/badges/ssl-secure.svg" alt="SSL Secure" className="h-8" />
  <img src="/badges/visa.svg" alt="Visa" className="h-6" />
  <img src="/badges/mastercard.svg" alt="Mastercard" className="h-6" />
  <img src="/badges/amex.svg" alt="American Express" className="h-6" />
  <img src="/badges/paypal.svg" alt="PayPal" className="h-6" />
</div>

// Guarantee banner
<div className="bg-primary-50 px-4 py-3">
  <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 text-sm">
    <div className="flex items-center gap-2">
      <TruckIcon className="h-5 w-5 text-primary-600" />
      <span className="text-primary-700">Free shipping over $50</span>
    </div>
    <div className="flex items-center gap-2">
      <RefreshIcon className="h-5 w-5 text-primary-600" />
      <span className="text-primary-700">30-day free returns</span>
    </div>
    <div className="flex items-center gap-2">
      <ShieldIcon className="h-5 w-5 text-primary-600" />
      <span className="text-primary-700">2-year warranty</span>
    </div>
  </div>
</div>
```

## Mobile Commerce Patterns

1. **Sticky add-to-cart**: Fixed button on mobile PDP
2. **Bottom sheet filters**: Slide-up filter panel
3. **Swipeable image gallery**: Touch-friendly product images
4. **Simplified checkout**: Single-page mobile checkout
5. **Apple/Google Pay**: One-tap payment buttons
