<script setup lang="ts">
import { useField } from 'vee-validate';

interface Props {
  id: string,
  name: string,
  label: string,
  type?: 'text' | 'email' | 'password' | 'number',
  modelValue: string,
  required?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string | unknown): void
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  required: false
})

const emit = defineEmits<Emits>()

const { value, errorMessage, handleBlur } = useField(props.name)

const hasError = computed(() => !!errorMessage.value)

watch(() => props.modelValue, (newValue) => {
  value.value = newValue
})

watch(value, (newValue) => {
  emit('update:modelValue', newValue)
})
</script>

<template>
  <div class="form__field">
    <label class="form__field-label" :for="id">{{ label }}</label>
    <input 
      :class="[
        'form__field-input',
        { 'form__field-input--error': hasError }
      ]"
      :id="id" 
      :name="name" 
      :type="type" 
      :required="required"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @blur="handleBlur"
    >
    <div 
      :class="[
        'form__field__error-message',
        {'form__field__error-message--active': errorMessage}
      ]">{{ errorMessage }}</div>
  </div>
</template>

<style lang="scss" scoped>
.form__field {
  margin-bottom: 3px;

  &-label {
    display: block;
    margin-bottom: 1px;
  }

  &-input {
    border: 1px solid $black;
    padding: 10px;
    font-size: 16px;
    border-radius: 3px;
    width: 100%;

    &--error {
      border-color: $red;
    }
  }

  &__error-message {
    color: $red;
    font-size: 13px;
    opacity: 0;
    min-height: 20px;

    &--active {
      opacity: 1;
    }
  }
}
</style>