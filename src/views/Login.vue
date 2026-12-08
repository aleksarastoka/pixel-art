<template>
  <h1>Login</h1>

  <v-form ref="form" class="form" @submit.prevent="login">
    <v-text-field v-model="username" label="Korisničko ime" :rules="usernameRules" />
    <v-text-field v-model="password" label="Lozinka" type="password" :rules="passwordRules" />
    <v-btn type="submit" color="primary" block :loading="loading">Prijavi se</v-btn>
  </v-form>

  <p>Nemaš nalog? <RouterLink :to="{ name: 'register' }">Registruj se</RouterLink></p>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { RouterLink, useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/AuthStore'
  import { useNotifyStore } from '@/stores/NotifyStore'
  import { usernameRules, passwordRules } from '@/utils/rules'

  const router = useRouter()
  const authStore = useAuthStore()
  const notifyStore = useNotifyStore()

  const form = ref() // v-form iz template-a (ref="form")
  const username = ref('')
  const password = ref('')
  const loading = ref(false)

  async function login() {
    // proveri sva polja; ako nesto ne valja, Vuetify ispod polja ispise gresku
    const { valid } = await form.value.validate()
    if (!valid) return

    loading.value = true
    try {
      await authStore.login(username.value, password.value)
      notifyStore.success(`Uspešna prijava. Zdravo, ${authStore.username}!`)
      router.push({ name: 'gallery' })
    } catch (e) {
      notifyStore.error((e as Error).message)
    } finally {
      loading.value = false
    }
  }
</script>

<style scoped>
  .form {
    width: 22rem;
    max-width: 100%;
    margin-bottom: 1rem;
  }

  a {
    color: #FF8A65;
  }
</style>
