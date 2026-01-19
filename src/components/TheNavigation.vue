<template>
  <nav id="nav">
    <RouterLink to="/" class="home-link">Home</RouterLink>
    <RouterLink to="/page1">Brazil</RouterLink>
  </nav>
</template>


<script>
import { RouterLink } from 'vue-router'
export default {
  name: 'TheNavigation',
  components: { RouterLink }, 
}
</script>