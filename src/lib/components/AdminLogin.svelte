<script lang="ts">
  import { login } from '../firebase/auth'

  interface Props {
    onSuccess?: () => void
  }

  let { onSuccess }: Props = $props()

  let email = $state('')
  let password = $state('')
  let loading = $state(false)
  let error = $state('')

  async function handleSubmit() {
    if (!email.trim() || !password) {
      error = 'Email dan password wajib diisi.'
      return
    }

    loading = true
    error = ''

    try {
      await login(email.trim(), password)

      onSuccess?.()
    } catch (err) {
      console.error(err)

      if (
        err instanceof Error &&
        'code' in err
      ) {
        const code = (err as { code: string }).code

        switch (code) {
          case 'auth/invalid-credential':
          case 'auth/wrong-password':
          case 'auth/user-not-found':
            error = 'Email atau password salah.'
            break

          case 'auth/invalid-email':
            error = 'Format email tidak valid.'
            break

          case 'auth/too-many-requests':
            error = 'Terlalu banyak percobaan. Coba lagi nanti.'
            break

          default:
            error = 'Gagal masuk. Silakan coba lagi.'
        }
      } else {
        error = 'Gagal masuk. Silakan coba lagi.'
      }
    } finally {
      loading = false
    }
  }
</script>

<svelte:head>
  <title>Admin Login — Catalog</title>
</svelte:head>

<main class="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
  <div class="w-full max-w-sm">
    <div class="mb-8">
      <h1 class="text-xl font-semibold tracking-tight text-zinc-900">
        Catalog
      </h1>

      <p class="mt-1 text-sm text-zinc-500">
        Administrator
      </p>
    </div>

    <div class="rounded-2xl border border-zinc-200 bg-white p-6">
      <div class="mb-6">
        <h2 class="text-lg font-semibold text-zinc-900">
          Masuk
        </h2>

        <p class="mt-1 text-sm text-zinc-500">
          Masuk untuk mengelola katalog.
        </p>
      </div>

      <form onsubmit={(event) => {
        event.preventDefault()
        handleSubmit()
      }} class="space-y-4">

        <div>
          <label
            for="email"
            class="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            bind:value={email}
            autocomplete="email"
            placeholder="admin@example.com"
            disabled={loading}
            class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:bg-zinc-50"
          />
        </div>

        <div>
          <label
            for="password"
            class="mb-1.5 block text-sm font-medium text-zinc-700"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            bind:value={password}
            autocomplete="current-password"
            placeholder="••••••••"
            disabled={loading}
            class="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 disabled:cursor-not-allowed disabled:bg-zinc-50"
          />
        </div>

        {#if error}
          <div
            role="alert"
            class="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        {/if}

        <button
          type="submit"
          disabled={loading}
          class="w-full rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </div>

    <p class="mt-6 text-center text-xs text-zinc-400">
      Administrator access only
    </p>
  </div>
</main>