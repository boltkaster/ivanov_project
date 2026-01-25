<template>
  <nav id="nav">
    <span id="logo">Blue Depth</span>
    <div class="nav-left">
    <RouterLink to="/" class="home-link">Home</RouterLink>
    <RouterLink to="/equipment">Equipment</RouterLink>
    <RouterLink to="/fish">Fish</RouterLink>
    <RouterLink to="/about">About</RouterLink>
  </div>
  </nav>
</template>


<script>
import { RouterLink } from 'vue-router'
export default {
  name: 'TheNavigation',
  components: { RouterLink }, 
}
</script>