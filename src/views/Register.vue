<template>
  <h1>Register</h1>

  <v-form ref="form" class="form" @submit.prevent="register">
    <v-text-field v-model="username" label="Korisničko ime" :rules="usernameRules" />
    <v-text-field v-model="password" label="Lozinka" type="password" :rules="passwordRules" />
    <v-text-field v-model="confirmPassword" label="Ponovi lozinku" type="password" :rules="confirmRules" />
    <v-btn type="submit" color="primary" block :loading="loading">Napravi nalog</v-btn>
  </v-form>

  <p>Već imaš nalog? <RouterLink :to="{ name: 'login' }">Prijavi se</RouterLink></p>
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
  const confirmPassword = ref('')
  const loading = ref(false)

  // ponovljena lozinka mora biti ista kao lozinka
  const confirmRules = [
    (v: string) => !!v || 'Ponovi lozinku',
    (v: string) => v === password.value || 'Lozinke se ne poklapaju',
  ]

  async function register() {
    // validate() ponovo proverava sva polja, pa i ponovljenu lozinku ako je lozinka u medjuvremenu promenjena
    const { valid } = await form.value.validate()
    if (!valid) return

    loading.value = true
    try {
      await authStore.register(username.value, password.value)
      notifyStore.success('Nalog je napravljen. Sada se prijavi.')
      router.push({ name: 'login' })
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
