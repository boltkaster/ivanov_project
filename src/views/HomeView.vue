<template>
     <div class="home">
    <PageHeader
      title="HOMEPAGE"
      subtitle="I DONT CARE"
      backgroundImage="images/aero.jpg"
    />
     </div>
</template>


<script>
import InfoCard from '@/components/InfoCard.vue'
import PageHeader from '@/components/PageHeader.vue'

export default {
  name: 'HomeView',
  components: {
    InfoCard,
    PageHeader
  },
  methods: {
    goToAbout() {
      this.$router.push('/about')
    }
  }
}
</script>
    