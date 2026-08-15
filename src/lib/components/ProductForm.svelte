<script lang="ts">
  import type {
    Product,
    ProviderType,
    ServiceType
  } from '../types/product'

  import {
    SERVICES,
    PROVIDERS
  } from '../config/catalog'

  interface Props {
    product?: Product | null
    onSubmit: (
      data: Omit<Product, 'id'>
    ) => Promise<void>
    onCancel?: () => void
  }

  let {
    product = null,
    onSubmit,
    onCancel
  }: Props = $props()

  let name = $state('')
  let service = $state<ServiceType>('pulsa')
  let provider = $state<ProviderType>('telkomsel')
  let price = $state('')
  let available = $state(true)
  let image = $state('')
  let description = $state('')

  let submitting = $state(false)
  let error = $state('')

  let isEditing = $derived(product !== null)

  $effect(() => {
    name = product?.name ?? ''
    service = product?.service ?? 'pulsa'
    provider = product?.provider ?? 'telkomsel'
    price = product?.price?.toString() ?? ''
    available = product?.available ?? true
    image = product?.image ?? ''
    description = product?.description ?? ''
  })

  $effect(() => {
    const providers = PROVIDERS[service]

    if (!providers.some((item) => item.id === provider)) {
      provider = providers[0].id
    }
  })

  async function handleSubmit() {
    error = ''

    if (!name.trim()) {
      error = 'Nama produk wajib diisi.'
      return
    }

    const numericPrice = Number(price)

    if (
      !price ||
      !Number.isFinite(numericPrice) ||
      numericPrice < 0
    ) {
      error = 'Harga produk tidak valid.'
      return
    }

    submitting = true

    try {
      await onSubmit({
        name: name.trim(),
        service,
        provider,
        price: numericPrice,
        available,
        ...(image.trim() && {
          image: image.trim()
        }),
        ...(description.trim() && {
          description: description.trim()
        })
      })
    } catch (err) {
      console.error('Product save error:', err)

      if (err instanceof Error) {
        error = err.message
      } else {
        error = 'Gagal menyimpan produk.'
      }

      throw err
    } finally {
      submitting = false
    }
  }
</script>

<div class="rounded-2xl border border-zinc-200 bg-white">
  <div class="border-b border-zinc-200 px-5 py-4">
    <h2 class="text-base font-semibold text-zinc-900">
      {isEditing ? 'Edit produk' : 'Tambah produk'}
    </h2>

    <p class="mt-1 text-sm text-zinc-500">
      {isEditing
        ? 'Perbarui informasi produk.'
        : 'Tambahkan produk baru ke katalog.'}
    </p>
  </div>

  <form
    onsubmit={(event) => {
      event.preventDefault()
      handleSubmit()
    }}
    class="space-y-5 p-5"
  >
    <!-- Nama -->
    <div>
      <label
        for="name"
        class="mb-1.5 block text-sm font-medium text-zinc-700"
      >
        Nama produk
      </label>

      <input
        id="name"
        type="text"
        bind:value={name}
        disabled={submitting}
        placeholder="Contoh: Telkomsel 10GB"
        class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
      />
    </div>

    <!-- Service + Provider -->
    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label
          for="service"
          class="mb-1.5 block text-sm font-medium text-zinc-700"
        >
          Jenis layanan
        </label>

        <select
          id="service"
          bind:value={service}
          disabled={submitting}
          class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
        >
          {#each SERVICES as option}
            <option value={option.id}>
              {option.name}
            </option>
          {/each}
        </select>
      </div>

      <div>
        <label
          for="provider"
          class="mb-1.5 block text-sm font-medium text-zinc-700"
        >
          Provider
        </label>

        <select
          id="provider"
          bind:value={provider}
          disabled={submitting}
          class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
        >
          {#each PROVIDERS[service] as option}
            <option value={option.id}>
              {option.name}
            </option>
          {/each}
        </select>
      </div>
    </div>

    <!-- Harga -->
    <div>
      <label
        for="price"
        class="mb-1.5 block text-sm font-medium text-zinc-700"
      >
        Harga
      </label>

      <div class="relative">
        <span
          class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-zinc-400"
        >
          Rp
        </span>

        <input
          id="price"
          type="number"
          min="0"
          step="1"
          bind:value={price}
          disabled={submitting}
          placeholder="25000"
          class="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-3.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
        />
      </div>
    </div>

    <!-- Image -->
    <div>
      <label
        for="image"
        class="mb-1.5 block text-sm font-medium text-zinc-700"
      >
        URL gambar
      </label>

      <input
        id="image"
        type="url"
        bind:value={image}
        disabled={submitting}
        placeholder="https://..."
        class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
      />

      <p class="mt-1.5 text-xs text-zinc-400">
        Opsional. Upload gambar akan kita kerjakan nanti.
      </p>
    </div>

    <!-- Description -->
    <div>
      <label
        for="description"
        class="mb-1.5 block text-sm font-medium text-zinc-700"
      >
        Deskripsi
      </label>

      <textarea
        id="description"
        rows="3"
        bind:value={description}
        disabled={submitting}
        placeholder="Deskripsi singkat produk..."
        class="w-full resize-none rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:bg-zinc-50"
      ></textarea>
    </div>

    <!-- Availability -->
    <label class="flex cursor-pointer items-center gap-3">
      <input
        type="checkbox"
        bind:checked={available}
        disabled={submitting}
        class="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
      />

      <span>
        <span class="block text-sm font-medium text-zinc-700">
          Produk tersedia
        </span>

        <span class="block text-xs text-zinc-400">
          Produk akan ditampilkan sebagai tersedia di katalog.
        </span>
      </span>
    </label>

    <!-- Error -->
    {#if error}
      <div
        role="alert"
        class="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
      >
        {error}
      </div>
    {/if}

    <!-- Actions -->
    <div
      class="flex justify-end gap-2 border-t border-zinc-100 pt-5"
    >
      {#if onCancel}
        <button
          type="button"
          onclick={onCancel}
          disabled={submitting}
          class="rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-50"
        >
          Batal
        </button>
      {/if}

      <button
        type="submit"
        disabled={submitting}
        class="rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting
          ? 'Menyimpan...'
          : isEditing
            ? 'Simpan perubahan'
            : 'Tambah produk'}
      </button>
    </div>
  </form>
</div>