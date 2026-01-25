<template>
    <div class="info-card">
      <h3 v-if="title" class="info-card__title">
        {{ title }}
      </h3>
  
      <div class="info-card__content">
        <slot />
      </div>
  
      <button
        v-if="actionText"
        class="info-card__action"
        @click="$emit('action')"
      >
        {{ actionText }}
      </button>
    </div>
  </template>
  
  <script>
  export default {
    name: 'InfoCard',
  
    props: {
      title: {
        type: String,
        default: ''
      },
      actionText: {
        type: String,
        default: ''
      }
    },
  
    emits: ['action']
  }
  </script>
  