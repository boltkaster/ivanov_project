<template>
  <footer class="footer">
    <div class="footer-container">

      <!-- Left: App name -->
      <div class="footer-section">
        <h3 class="footer-title">{{ appName }}</h3>
        <p class="footer-copy">© {{ currentYear }} Volodymyr Ivanov</p>
      </div>

      <!-- Center: Button to toggle InfoCard -->
      <div class="footer-section footer-links">
        <button class="footer-link" @click="toggleCard">
          About this project
        </button>
      </div>

      <!-- Right: InfoCard -->
      <div class="footer-section footer-card">
        <InfoCard
          v-if="showCard"
          title="About this project"
        >
          <p>This project demonstrates Vue 3 fundamentals using the Options API.</p>
          <p>It uses reusable components, Vue Router, and proper layout.</p>
          <button class="info-card-button" @click="goToAbout">
            Read More
          </button>
        </InfoCard>
      </div>

    </div>
  </footer>
</template>

<script>
import InfoCard from './InfoCard.vue'

export default {
  name: 'AppFooter',

  components: {
    InfoCard
  },

  data() {
    return {
      appName: 'Blue Depth Aquarium',
      showCard: false
    }
  },

  computed: {
    currentYear() {
      return new Date().getFullYear()
    }
  },

  methods: {
    toggleCard() {
      this.showCard = !this.showCard
    },
    goToAbout() {
      this.$router.push('/about')
      this.showCard = false
    }
  }
}
</script>
