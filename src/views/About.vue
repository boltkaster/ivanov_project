<template>
    <!-- Page-level background -->
    <div
      class="page-background"
      style="background-image: url('/images/background4.jpg')"
    >
      <div class="home">
        <!-- PageHeader -->
        <PageHeader
          title="O projekte"
          subtitle="Prečo sme vytvorili Blue Depth Aquarium"
        backgroundImage="/images/blue.jpg"
        />
  
        <!-- Content box -->
        <div class="content-box">
          <!-- Introduction -->
          <section class="about-intro">
            <h2>Prečo táto stránka vznikla</h2>
            <p>
              Blue Depth Aquarium je projekt zameraný na pomoc začiatočníkom
              pri vytváraní ich prvého akvária. Chcel som vytvoriť jednoduchý a
              prehľadný zdroj informácií, ktorý by spojil tipy na výbavu, starostlivosť
              a odporúčané druhy rýb na jednom mieste.
            </p>
            <p>
              Mojím cieľom je umožniť každému nadšencovi akvaristiky rýchlejšie
              a bezpečnejšie začať, vyhnúť sa častým chybám a objaviť krásu
              podmorského sveta aj doma.
            </p>
          </section>
  
          <!-- Project Features -->
          <section class="about-features">
            <h2>Čo nájdete na stránke</h2>
            <div class="home-cards">
              <InfoCard title="Tipy na výbavu">
                <p>
                  Odporúčania pre začiatočnícke akvária – filtre, svetlá, dekorácie a ďalšie.
                </p>
              </InfoCard>
  
              <InfoCard title="Odporúčané ryby">
                <p>
                  Prehľad vhodných druhov rýb pre začínajúcich akvaristov s tipmi na starostlivosť.
                </p>
              </InfoCard>
  
              <InfoCard title="Udržateľnosť a starostlivosť">
                <p>
                  Ako sa starať o akvárium a ryby zodpovedne, vrátane údržby vody a výživy.
                </p>
              </InfoCard>
            </div>
          </section>
  
          <!-- Motivation -->
          <section class="about-motivation">
            <h2>Prečo som sa rozhodol pomôcť</h2>
            <p>
              Akvaristika je krásny koníček, ale začiatky môžu byť náročné.
              Chcel som vytvoriť stránku, ktorá by nováčikom poskytla prehľadné
              a zrozumiteľné informácie, bez nutnosti hľadať množstvo článkov a videí.
            </p>
            <p>
              Tento projekt je výsledkom mojej snahy spojiť praktické rady, odporúčania a vizuálne príťažlivú prezentáciu podvodného sveta.
            </p>
          </section>
  
          <!-- Social Media Links -->
          <section class="about-socials">
            <h2>Sledujte nás</h2>
            <p>Pre viac tipov a aktualít nás nájdete aj na sociálnych sieťach:</p>
            <div class="home-cards">
              <InfoCard title="Facebook">
                <p>
                  <a href="#" target="_blank">https://facebook.com/placeholder</a>
                </p>
              </InfoCard>
  
              <InfoCard title="Instagram">
                <p>
                  <a href="#" target="_blank">https://instagram.com/placeholder</a>
                </p>
              </InfoCard>
  
              <InfoCard title="YouTube">
                <p>
                  <a href="#" target="_blank">https://youtube.com/placeholder</a>
                </p>
              </InfoCard>
            </div>
          </section>
  
          <!-- Call to action -->
          <section class="home-cta">
            <p>
              Chcete sa dozvedieť viac alebo nám napísať spätnú väzbu?
            </p>
            <button class="cta-button" @click="goToContact">
              Kontaktujte nás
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
    name: 'AboutView',
    components: {
      InfoCard,
      PageHeader
    },
    methods: {
      goToContact() {
        this.$router.push('/contact') // placeholder page
      }
    }
  }
  </script>
  