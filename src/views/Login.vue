<template>
  <h1>Login</h1>

  <v-form ref="form" class="form" @submit.prevent="submit">
    <v-text-field v-model="username" label="Korisničko ime" :rules="usernameRules" />
    <v-text-field v-model="password" label="Lozinka" type="password" :rules="passwordRules" />
    <v-btn type="submit" color="primary" block :loading="loading">Prijavi se</v-btn>
  </v-form>

  <p>Nemaš nalog? <RouterLink :to="{ name: 'register' }">Registruj se</RouterLink></p>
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

  // ref na v-form, da bismo pre slanja pokrenuli proveru svih polja
  const form = ref<FormRef | null>(null)
  const username = ref('')
  const password = ref('')
  const loading = ref(false)

  async function submit() {
    const result = await form.value?.validate()
    if (!result?.valid) return

    loading.value = true
    try {
      await auth.login(username.value, password.value)
      notify.success(`Dobrodošao, ${auth.username}!`)
      router.push({ name: 'gallery' })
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
