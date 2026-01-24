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

        <!-- Recommendations section -->
        <section class="home-recommendations">
          <h2>Odporúčania pre vaše akvárium</h2>
          <p>
            Na tejto stránke nájdete tipy a odporúčania, ako správne zariadiť
            vaše domáce akvárium. Či už ide o výber vhodných rýb, dekorácií
            alebo potrebného vybavenia, poradíme vám krok za krokom.
          </p>

          <p>
            Správne vybavenie akvária je kľúčové pre zdravý život rýb. Od
            filtrov, ohrievačov, svetelných systémov až po dekorácie – všetko
            má svoj význam pre stabilitu a estetiku akvária.
          </p>

          <img
            src="/images/equipment.png"
            alt="Akváriové vybavenie"
            style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
          />

          <p>
            Vybrané druhy rýb môžu spolu bezpečne koexistovať, ale je dôležité
            brať ohľad na veľkosť akvária, povahu rýb a ich potreby.
          </p>

          <img
            src="/images/fish-tank.jpg"
            alt="Ryby v akváriu"
            style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
          />

          <p>
            Pravidelná starostlivosť, údržba vody a správna strava sú nevyhnutné
            pre krásne a zdravé akvárium.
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
