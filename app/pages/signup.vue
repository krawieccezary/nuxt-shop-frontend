<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import type { RegisterUserDto } from '~/modules/user/application/dto/register-user.dto'
import { useAuth } from '~/composables/use-auth'

const { register } = useAuth()

const schema = yup.object({
  name: yup.string().required('Name is required'),
  surname: yup.string().required('Surname is required'),
  email: yup.string().required('Email is required').email('Invalid email'),
  password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
  confirmPassword: yup.string()
    .required('Confirm password is required')
    .min(8, 'Password must be at least 8 characters')
    .oneOf([yup.ref('password')], 'Passwords do not match')
})

const form = ref<RegisterUserDto>({
  name: '',
  surname: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const { handleSubmit, isSubmitting } = useForm({
  validationSchema: schema,
  initialValues: {...form.value}
})

const onSubmit = handleSubmit(form => {
  register(form)
    .then(() => {
      navigateTo('/login')
    })
    .catch((error) => {
      console.error(error)
    })
})
</script>

<template>
  <form class="form" novalidate @submit="onSubmit">
    <ui-form-field 
      id="name"
      name="name"
      label="Name"
      v-model="form.name"
      required
    />
    <ui-form-field 
      id="surname"
      name="surname"
      label="Surname"
      v-model="form.surname"
      required
    />
    <ui-form-field 
      id="email"
      name="email"
      label="Email"
      v-model="form.email"
      type="email"
      required
    />
    <ui-form-field 
      id="password"
      name="password"
      label="Password"
      v-model="form.password"
      type="password"
      required
    />
    <ui-form-field 
      id="confirmPassword"
      name="confirmPassword"
      label="Confirm Password"
      v-model="form.confirmPassword"
      type="password"
      required
    />
    <ui-btn 
      class="mt-2" 
      type="submit"
      action 
      :disabled="isSubmitting"
    >
      Sign up
    </ui-btn>
    <nuxt-link class="center mt-2" to="/login">Login</nuxt-link>
  </form>
</template>