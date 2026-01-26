<template>
    <button class="theme-switch" @click="toggle">
      Change Theme
    </button>
  </template>
  
  <script>
  import { useThemeStore } from '../stores/themes.js'
  
  export default {
  methods: {
    toggle() {
      const store = useThemeStore()
      store.toggleTheme()
    }
  }
} 
  </script>