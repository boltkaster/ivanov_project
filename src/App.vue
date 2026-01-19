<template>
  <div id="app-layout">
    <header>
      <TheNavigation />
    </header>

    <main class="content">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { RouterView } from 'vue-router'
import './assets/main.css'
import InfoCard from './components/InfoCard.vue'
import TheNavigation from './components/TheNavigation.vue'
import AppFooter from './components/AppFooter.vue'

export default {
  name: 'App',
  components: {
    TheNavigation,
    AppFooter,
    RouterView
  }
}
</script>
