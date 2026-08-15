<script lang="ts">
  import { onMount } from 'svelte'
  import ProductForm from './ProductForm.svelte'
  import { logout } from '../firebase/auth'
  import {
    subscribeToProducts,
    createProduct,
    editProduct,
    removeProduct
  } from '../services/product.service'
  import type { Product } from '../types/product'

  let products = $state<Product[]>([])
  let loading = $state(true)
  let error = $state('')

  let showForm = $state(false)
  let editingProduct = $state<Product | null>(null)
  let deletingId = $state<string | null>(null)

  onMount(() => {
    const unsubscribe = subscribeToProducts((data) => {
      products = data
      loading = false
    })

    return unsubscribe
  })

  function openCreateForm() {
    editingProduct = null
    showForm = true
    error = ''
  }

  function openEditForm(product: Product) {
    editingProduct = product
    showForm = true
    error = ''
  }

  function closeForm() {
    showForm = false
    editingProduct = null
  }

  async function handleSubmit(
    data: Omit<Product, 'id'>
  ) {
    error = ''

    if (editingProduct) {
      await editProduct(editingProduct.id, data)
    } else {
      await createProduct(data)
    }

    closeForm()
  }

  async function handleDelete(product: Product) {
    const confirmed = confirm(
      `Hapus produk "${product.name}"?`
    )

    if (!confirmed) return

    deletingId = product.id
    error = ''

    try {
      await removeProduct(product.id)
    } catch (err) {
      console.error(err)
      error = 'Gagal menghapus produk.'
    } finally {
      deletingId = null
    }
  }

  async function handleLogout() {
    await logout()
    window.location.href = '/admin'
  }
</script>

<svelte:head>
  <title>Admin — Catalog</title>
</svelte:head>

<div class="min-h-screen bg-zinc-50">
  <header class="border-b border-zinc-200 bg-white">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <div>
        <h1 class="text-lg font-semibold tracking-tight text-zinc-900">
          Catalog
        </h1>

        <p class="text-xs text-zinc-500">
          Administrator
        </p>
      </div>

      <button
        type="button"
        onclick={handleLogout}
        class="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
      >
        Keluar
      </button>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">

    {#if showForm}

      <div class="mx-auto max-w-2xl">
        <button
          type="button"
          onclick={closeForm}
          class="mb-5 text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
        >
          ← Kembali ke produk
        </button>

        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      </div>

    {:else}

      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-900">
            Produk
          </h2>

          <p class="mt-1 text-sm text-zinc-500">
            Kelola produk dan ketersediaan katalog.
          </p>
        </div>

        <button
          type="button"
          onclick={openCreateForm}
          class="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          Tambah produk
        </button>
      </div>

      {#if error}
        <div class="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <p class="text-sm text-red-700">
            {error}
          </p>
        </div>
      {/if}

      {#if loading}

        <div class="rounded-2xl border border-zinc-200 bg-white py-16 text-center">
          <p class="text-sm text-zinc-500">
            Memuat produk...
          </p>
        </div>

      {:else if products.length === 0}

        <div class="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
          <h3 class="text-sm font-semibold text-zinc-900">
            Belum ada produk
          </h3>

          <p class="mt-1 text-sm text-zinc-500">
            Tambahkan produk pertama untuk mulai mengisi katalog.
          </p>

          <button
            type="button"
            onclick={openCreateForm}
            class="mt-5 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Tambah produk
          </button>
        </div>

      {:else}

        <div class="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <div class="overflow-x-auto">
            <table class="w-full min-w-[700px] text-left">
              <thead class="border-b border-zinc-200 bg-zinc-50">
                <tr>
                  <th class="px-5 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Produk
                  </th>

                  <th class="px-5 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Kategori
                  </th>

                  <th class="px-5 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Harga
                  </th>

                  <th class="px-5 py-3 text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Status
                  </th>

                  <th class="px-5 py-3 text-right text-xs font-medium uppercase tracking-wide text-zinc-500">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody class="divide-y divide-zinc-100">
                {#each products as product (product.id)}
                  <tr class="transition hover:bg-zinc-50">
                    <td class="px-5 py-4">
                      <p class="text-sm font-medium text-zinc-900">
                        {product.name}
                      </p>

                      {#if product.description}
                        <p class="mt-0.5 max-w-sm truncate text-xs text-zinc-500">
                          {product.description}
                        </p>
                      {/if}
                    </td>

                    <td class="px-5 py-4 text-sm text-zinc-600">
                      {product.service} · {product.provider}
                    </td>

                    <td class="px-5 py-4 text-sm font-medium text-zinc-900">
                      Rp{product.price.toLocaleString('id-ID')}
                    </td>

                    <td class="px-5 py-4">
                      {#if product.available}
                        <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          Tersedia
                        </span>
                      {:else}
                        <span class="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500">
                          Habis
                        </span>
                      {/if}
                    </td>

                    <td class="px-5 py-4">
                      <div class="flex justify-end gap-2">
                        <button
                          type="button"
                          onclick={() => openEditForm(product)}
                          class="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          disabled={deletingId === product.id}
                          onclick={() => handleDelete(product)}
                          class="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === product.id
                            ? 'Menghapus...'
                            : 'Hapus'}
                        </button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>

      {/if}

    {/if}
  </main>
</div>