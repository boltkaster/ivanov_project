<template>
    <div class="info-card">
      <!-- Optional header -->
      <h3 v-if="title" class="info-card__title">
        {{ title }}
      </h3>
  
      <!-- Content slot -->
      <div class="info-card__content">
        <slot />
      </div>
  
      <!-- Optional action -->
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
  