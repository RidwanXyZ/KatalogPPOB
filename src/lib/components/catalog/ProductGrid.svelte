<script lang="ts">
  import ProductCard from '../ProductCard.svelte'

  import type {
    Product,
    ProviderType,
    ServiceType
  } from '../../types/product'

  interface Props {
    products: Product[]
    service: ServiceType
    provider: ProviderType
    onselect?: (product: Product) => void
  }

  let {
    products,
    service,
    provider,
    onselect
  }: Props = $props()

  let filteredProducts = $derived(
    products.filter(
      (product) =>
        product.service === service &&
        product.provider === provider &&
        product.available
    )
  )
</script>

<section aria-labelledby="product-title">
  <div class="mb-4">
    <h2
      id="product-title"
      class="text-lg font-semibold text-[#464B71]"
    >
      Pilih produk
    </h2>

    <p class="mt-1 text-sm text-[#464B71]/65">
      Pilih produk yang ingin kamu pesan.
    </p>
  </div>

  {#if filteredProducts.length === 0}
    <div
      class="rounded-2xl border border-dashed border-[#464B71]/15 bg-white px-6 py-12 text-center"
    >
      <p class="text-sm font-medium text-[#464B71]">
        Belum ada produk tersedia
      </p>

      <p class="mt-1 text-xs text-[#464B71]/55">
        Produk untuk provider ini belum tersedia.
      </p>
    </div>
  {:else}
    <div
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {#each filteredProducts as product (product.id)}
        <ProductCard
          {product}
          onclick={() => onselect?.(product)}
        />
      {/each}
    </div>
  {/if}
</section>