<template>
  <h1>Register</h1>

  <v-form ref="form" class="form" @submit.prevent="submit">
    <v-text-field v-model="username" label="Korisničko ime" :rules="usernameRules" />
    <v-text-field v-model="password" label="Lozinka" type="password" :rules="passwordRules" />
    <v-text-field v-model="confirm" label="Ponovi lozinku" type="password" :rules="confirmRules" />
    <v-btn type="submit" color="primary" block :loading="loading">Napravi nalog</v-btn>
  </v-form>

  <p>Već imaš nalog? <RouterLink :to="{ name: 'login' }">Prijavi se</RouterLink></p>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import { RouterLink, useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'
  import { useNotifyStore } from '@/stores/notify'
  import { errorMessage } from '@/api/client'
  import { usernameRules, passwordRules, type FormRef } from '@/utils/rules'

  const auth = useAuthStore()
  const notify = useNotifyStore()
  const router = useRouter()

  const form = ref<FormRef | null>(null)
  const username = ref('')
  const password = ref('')
  const confirm = ref('')
  const loading = ref(false)

  // pravilo poredi ponovljenu lozinku sa poljem password
  const confirmRules = [
    (v: string) => !!v || 'Ponovi lozinku',
    (v: string) => v === password.value || 'Lozinke se ne poklapaju',
  ]

  async function submit() {
    const result = await form.value?.validate()
    if (!result?.valid) return

    loading.value = true
    try {
      await auth.register(username.value, password.value)
      notify.success('Nalog je napravljen. Sada se prijavi.')
      router.push({ name: 'login' })
    } catch (e) {
      notify.error(errorMessage(e))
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
