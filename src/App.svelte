<script lang="ts">
  import { onMount } from 'svelte'
  import ProductCard from './lib/components/ProductCard.svelte'
  import AdminLogin from './lib/components/AdminLogin.svelte'
  import AdminDashboard from './lib/components/AdminDashboard.svelte'
  import { subscribeToProducts } from './lib/services/product.service'
  import type { Product } from './lib/types/product'
  import { observeAuth } from './lib/firebase/auth'

  const path = window.location.pathname

  const isAdminRoute = path === '/admin'
  const isDashboardRoute = path === '/admin/dashboard'

  let authLoading = $state(true)
  let authenticated = $state(false)


  let products = $state<Product[]>([])
  let loading = $state(true)
  let error = $state('')


  onMount(() => {
    const unsubscribeAuth = observeAuth((user) => {
      authenticated = user !== null
      authLoading = false
  
      if (isDashboardRoute && !user) {
        window.location.href = '/admin'
      }
    })
  
    if (isAdminRoute || isDashboardRoute) {
      loading = false
  
      return () => {
        unsubscribeAuth()
      }
    }
  
    const unsubscribeProducts = subscribeToProducts((data) => {
      products = data
      loading = false
    })
  
    return () => {
      unsubscribeAuth()
      unsubscribeProducts()
    }
  })
    
</script>

<svelte:head>
  <title>
    {isAdminRoute || isDashboardRoute ? 'Admin — Catalog' : 'Catalog'}
  </title>

  <meta
    name="description"
    content="Katalog produk"
  />
</svelte:head>

{#if authLoading}

  <div class="flex min-h-screen items-center justify-center bg-zinc-50">
    <p class="text-sm text-zinc-500">
      Memuat...
    </p>
  </div>

{:else if isDashboardRoute && authenticated}

  <AdminDashboard />

{:else if isAdminRoute && authenticated}

  <AdminDashboard />

{:else if isAdminRoute}

  <AdminLogin
    onSuccess={() => {
      window.location.href = '/admin/dashboard'
    }}
  />

{:else}

  <div class="min-h-screen bg-zinc-50">
    <header class="border-b border-zinc-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div>
          <h1 class="text-lg font-semibold tracking-tight text-zinc-900">
            Catalog
          </h1>

          <p class="text-xs text-zinc-500">
            Daftar produk
          </p>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div class="mb-6">
        <h2 class="text-2xl font-semibold tracking-tight text-zinc-900">
          Produk
        </h2>

        <p class="mt-1 text-sm text-zinc-500">
          Pilih produk yang tersedia.
        </p>
      </div>

      {#if loading}

        <div class="py-16 text-center">
          <p class="text-sm text-zinc-500">
            Memuat produk...
          </p>
        </div>

      {:else if error}

        <div class="rounded-xl border border-red-200 bg-red-50 p-4">
          <p class="text-sm text-red-700">
            {error}
          </p>
        </div>

      {:else if products.length === 0}

        <div class="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
          <h3 class="text-sm font-semibold text-zinc-900">
            Belum ada produk
          </h3>

          <p class="mt-1 text-sm text-zinc-500">
            Produk yang tersedia akan muncul di sini.
          </p>
        </div>

      {:else}

        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {#each products as product (product.id)}
            <ProductCard {product} />
          {/each}
        </div>

      {/if}
    </main>
  </div>

{/if}