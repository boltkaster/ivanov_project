<template>
  <nav id="nav">
    <RouterLink to="/" class="home-link">Home</RouterLink>
    <RouterLink to="/equipment">Equipment</RouterLink>
    <RouterLink to="/fish">Fish</RouterLink>
    <RouterLink to="/about">About</RouterLink>
  </nav>
</template>


<script>
import { RouterLink } from 'vue-router'
export default {
  name: 'TheNavigation',
  components: { RouterLink }, 
}
</script>