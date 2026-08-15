<script lang="ts">
  import {
    PROVIDERS,
    type ProviderOption
  } from '../../config/catalog'

  import type {
    ProviderType,
    ServiceType
  } from '../../types/product'

  interface Props {
    service: ServiceType
    value: ProviderType | null
    onchange: (provider: ProviderType) => void
  }

  let {
    service,
    value = null,
    onchange
  }: Props = $props()

  let providers = $derived(PROVIDERS[service])

  function selectProvider(provider: ProviderOption) {
    onchange(provider.id)
  }
</script>

<section aria-labelledby="provider-title">
  <div class="mb-4">
    <h2
      id="provider-title"
      class="text-lg font-semibold text-[#464B71]"
    >
      Pilih provider
    </h2>

    <p class="mt-1 text-sm text-[#464B71]/65">
      Pilih provider dari layanan yang kamu pilih.
    </p>
  </div>

  <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    {#each providers as provider}
      <button
        type="button"
        aria-pressed={value === provider.id}
        onclick={() => selectProvider(provider)}
        class={[
          'rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-200',
          value === provider.id
            ? 'border-[#118AB2] bg-[#7CD5C7]/20 text-[#464B71] shadow-sm'
            : 'border-[#464B71]/10 bg-white text-[#464B71] hover:border-[#118AB2]/40 hover:shadow-sm'
        ]}
      >
        <div class="flex items-center justify-between gap-2">
          <span>{provider.name}</span>

          {#if value === provider.id}
            <span
              class="text-xs font-bold text-[#118AB2]"
              aria-hidden="true"
            >
              ✓
            </span>
          {/if}
        </div>
      </button>
    {/each}
  </div>
</section>