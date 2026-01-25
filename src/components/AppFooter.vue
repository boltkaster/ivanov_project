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
  <InfoCard v-if="showCard" title="O projekte">
    <p>
      Táto webová stránka pomáha začiatočníkom objavovať svet akvárií, 
      dozvedieť sa o rybách, vybavení a správnej starostlivosti.
    </p>
    <p>
      Ponúka návody, tipy a interaktívny obsah, ktorý uľahčuje začiatky v akvaristike.
    </p>
    <button class="info-card-button" @click="goToAbout">
      Viac informácií
    </button>
  </InfoCard>
</div>

    </div>
    <div class="footer-section">
      <ThemeSwitch />
    </div>
  </footer>
</template>

<script>
import InfoCard from './InfoCard.vue'
import ThemeSwitch from './ThemeSwitch.vue'
export default {
  name: 'AppFooter',

  components: {
    InfoCard,
    ThemeSwitch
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
