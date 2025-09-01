<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import type { LoginUserDto } from '~/modules/user/application/dto/login-user.dto'

const schema = yup.object({
  email: yup.string().required('Email is required').email('Invalid email'),
  password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters')
})

const form = ref<LoginUserDto>({
  email: '',
  password: ''
})

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: schema,
  initialValues: {...form.value}
})

const onSubmit = handleSubmit((form) => {
  console.log('form submitted:', form)
})
</script>

<template>
  <form class="form" @submit="onSubmit" novalidate>
    <ui-form-field 
      id="email"
      name="email"
      label="Email"
      type="email"
      v-model="form.email"
      required
    />
    <ui-form-field 
      id="password"
      name="password"
      label="Password"
      type="password"
      v-model="form.password"
      required
    />
    <div class="text-right">
      <nuxt-link class="form__field-link" to="/forgot-password">Forgot password?</nuxt-link>
    </div>
    <ui-btn type="submit" action :disabled="isSubmitting">Login</ui-btn>
    <nuxt-link class="center mt-2" to="/signup">Sign up</nuxt-link>
  </form>
</template>

