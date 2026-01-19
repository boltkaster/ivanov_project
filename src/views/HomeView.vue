<template>
     <div class="home">
      <h1>HOMEPAGE</h1>
     </div>
</template>


<script>
import InfoCard from '@/components/InfoCard.vue'

export default {
  name: 'HomeView',
  components: {
    InfoCard
  },
  methods: {
    goToAbout() {
      this.$router.push('/about')
    }
  }
}
</script>
    