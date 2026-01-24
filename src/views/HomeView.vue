<template>
  <!-- Page-level background -->
  <div
    class="page-background"
    style="background-image: url('/images/background1.jpg')"
  >
    <div class="home">
      <!-- PageHeader stays the same -->
      <PageHeader
        title="Blue Depth Aquarium"
        subtitle="Objavte život pod hladinou"
        backgroundImage="/images/aero.jpg"
      />

      <!-- Content box wrapping all text -->
      <div class="content-box">
        <!-- Intro text section -->
        <section class="home-intro">
          <h2>Vitajte v Blue Depth Aquarium</h2>
          <p>
            Blue Depth Aquarium je moderná webová prezentácia zameraná na
            podmorský svet, morský život a ochranu vodných ekosystémov.
            Cieľom projektu je priblížiť krásu oceánov a sladkovodných biotopov
            prostredníctvom interaktívnej webovej stránky.
          </p>

          <p>
            Na stránke nájdete informácie o rôznych druhoch rýb, koralových
            útesoch, sladkovodných akváriách a zaujímavostiach zo sveta akvaristiky.
          </p>
        </section>

        <!-- Highlights with InfoCards -->
        <section class="home-highlights">
          <h2>Čo u nás nájdete</h2>

          <div class="home-cards">
            <InfoCard title="Morské akváriá">
              <p>
                Expozície zamerané na tropické ryby, koraly a život v oceánoch.
              </p>
            </InfoCard>

            <InfoCard title="Sladkovodné biotopy">
              <p>
                Rieky, jazerá a exotické sladkovodné akváriá z celého sveta.
              </p>
            </InfoCard>

            <InfoCard title="Ochrana prírody">
              <p>
                Vzdelávacie informácie o ochrane vodných ekosystémov
                a udržateľnosti.
              </p>
            </InfoCard>
          </div>
        </section>

        <!-- Call to action -->
        <section class="home-cta">
          <p>
            Chcete sa dozvedieť viac o projekte a jeho funkcionalite?
          </p>
          <button class="cta-button" @click="goToAbout">
            Prejsť na stránku O projekte
          </button>
        </section>
      </div> <!-- end content-box -->

    </div>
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