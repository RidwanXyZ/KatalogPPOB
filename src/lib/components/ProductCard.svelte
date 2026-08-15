<script lang="ts">
  import type { Product } from '../types/product'

  interface Props {
    product: Product
    onclick?: () => void
  }

  let { product, 
        onclick
      }: Props = $props()
</script>

<button
  type="button"
  onclick={onclick}
  class="group block w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left transition hover:border-zinc-300 hover:shadow-sm"
>

  {#if product.image}
    <div class="aspect-square overflow-hidden bg-zinc-100">
      <img
        src={product.image}
        alt={product.name}
        class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        loading="lazy"
      />
    </div>
  {:else}
    <div class="flex aspect-square items-center justify-center bg-zinc-100">
      <span class="text-sm text-zinc-400">No image</span>
    </div>
  {/if}

  <div class="space-y-3 p-4">
    <div>
      <p class="mb-1 text-xs font-medium text-zinc-500">
        {product.service} · {product.provider}
      </p>

      <h2 class="line-clamp-2 text-sm font-semibold leading-5 text-zinc-900">
        {product.name}
      </h2>
    </div>

    <div class="flex items-end justify-between gap-3">
      <p class="text-base font-bold tracking-tight text-zinc-900">
        Rp{product.price.toLocaleString('id-ID')}
      </p>

      {#if product.available}
        <span
          class="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700"
        >
          Tersedia
        </span>
      {:else}
        <span
          class="whitespace-nowrap rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-500"
        >
          Habis
        </span>
      {/if}
    </div>
  </div>
</button>