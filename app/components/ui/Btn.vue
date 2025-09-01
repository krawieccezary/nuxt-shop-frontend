<script setup lang="ts">
interface Props {
  type?: 'button' | 'submit',
  disabled?: boolean,
  primary?: boolean,
  action?: boolean,
  link?: boolean
}

interface Emits {
  (e: 'click'): void
}

const props = withDefaults(defineProps<Props>(), {
  type: 'button',
  disabled: false,
  primary: true
})

const emit = defineEmits<Emits>()
</script>

<template>
  <button
    :class="[
      'btn',
      {
        'btn--primary': primary,
        'btn--action': action,
        'btn--link': link
      }
    ]"
    :type="type"
    :disabled="disabled"
  >
    <slot></slot>
  </button>
</template>

<style lang="scss">
.btn {
  border-radius: 3px;
  font-size: 16px;
  padding: 10px 20px;
  background-color: unset;
  cursor: pointer;

  &--primary {
    border: 1px solid $black;
    background-color: $black;
    color: $white;

    &:hover {
      background-color: $white;
      color: $black;
    }
  }

  &--action {
    border: 1px solid $accent-color;
    background-color: $accent-color;
    color: $white;

    &:hover {
      background-color: $white;
      color: $black;
    }
  }

  &--link {
    background-color: unset;
    border: none;
    cursor: pointer;
    text-align: left;
  }
}
</style>