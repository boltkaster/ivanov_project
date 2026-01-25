<template>
    <button class="theme-switch" @click="toggle">
      Change Theme
    </button>
  </template>
  
  <script>
  import { useThemeStore } from '../stores/themes.js'
  
  export default {
    setup() {
      const store = useThemeStore()
      const toggle = () => store.toggleTheme()
      return { toggle }
    }
  }
  </script>