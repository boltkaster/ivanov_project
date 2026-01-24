<template>
    <!-- Page-level background -->
    <div
      class="page-background"
      style="background-image: url('/images/background2.jpg')"
    >
      <div class="home">
        <!-- PageHeader -->
        <PageHeader
          title="Začiatočnícke akváriové vybavenie"
          subtitle="Tipy a odporúčania pre vaše prvé akvárium"
        backgroundImage="/images/blue.jpg"
        />
  
        <!-- Content box -->
        <div class="content-box">
          <!-- Introduction -->
          <section class="equipment-intro">
            <h2>Prečo správne vybavenie záleží</h2>
            <p>
              Správne vybavenie je základom zdravého a krásneho akvária. Pre
              začiatočníkov môže byť výber správneho filtra, ohrievača a svetla
              kľúčový pre úspešný štart.
            </p>
            <p>
              Tento článok vám pomôže pochopiť, na čo sa zamerať pri výbere
              základného vybavenia a čo je dôležité sledovať pri kúpe.
            </p>
          </section>
  
          <!-- Recommended Equipment -->
          <section class="equipment-list">
            <h2>Najdôležitejšie vybavenie</h2>
  
            <div class="home-cards">
              <InfoCard title="Filter">
                <p>
                  Kvalitný filter zabezpečí čistotu vody a zdravé prostredie pre
                  vaše ryby. Odporúča sa kanálový alebo vonkajší filter podľa veľkosti akvária.
                </p>
                <img
                  src="/images/filter.jpg"
                  alt="Akváriový filter"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
  
              <InfoCard title="Ohrievač">
                <p>
                  Pre tropické ryby je udržiavanie stabilnej teploty nevyhnutné.
                  Vyberajte ohrievač s termostatom vhodný na objem vášho akvária.
                </p>
                <img
                  src="/images/heater.jpg"
                  alt="Akváriový ohrievač"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
  
              <InfoCard title="Osvetlenie">
                <p>
                  Správne osvetlenie podporuje rast rastlín a zvýrazňuje farby rýb.
                  LED svetlá sú vhodné pre začiatočníkov kvôli nízkej spotrebe a jednoduchosti.
                </p>
                <img
                  src="/images/led-light.jpg"
                  alt="LED osvetlenie"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
            </div>
          </section>
          <h2>Odporúčané vybavenie pre začiatočníkov</h2>
<Table
  :columns="['Equipment', 'Purpose', 'Price Range', 'Notes']"
  :rows="[
    { Equipment: 'Filter', Purpose: 'Udržiava čistú vodu a cirkuláciu', 'Price Range': '20-50€', Notes: 'Zvoľte vhodný výkon podľa veľkosti akvária' },
    { Equipment: 'Heater', Purpose: 'Udržuje stabilnú teplotu vody', 'Price Range': '15-40€', Notes: 'Vhodné pre tropické ryby, nastaviteľný termostat' },
    { Equipment: 'Lighting', Purpose: 'Poskytuje svetlo pre rastliny a ryby', 'Price Range': '20-60€', Notes: 'LED svetlá sú úsporné a farebné' },
    { Equipment: 'Gravel/Substrate', Purpose: 'Dekorácia a podklad pre rastliny', 'Price Range': '10-30€', Notes: 'Tmavšie farby zvýraznia ryby, dobre pre korene rastlín' },
    { Equipment: 'Water Test Kit', Purpose: 'Kontrola kvality vody', 'Price Range': '15-35€', Notes: 'Merajte pH, tvrdosť, amoniak, dusitany' },
    { Equipment: 'Aquarium Thermometer', Purpose: 'Monitoruje teplotu vody', 'Price Range': '5-10€', Notes: 'Ideálne digitálne alebo klasické plávajúce' },
    { Equipment: 'Air Pump & Air Stone', Purpose: 'Zvyšuje kyslík vo vode a cirkuláciu', 'Price Range': '10-25€', Notes: 'Vhodné pre husté osadenie alebo malé akváriá' },
    { Equipment: 'Decorations/Plants', Purpose: 'Úkryty pre ryby a estetika', 'Price Range': '10-50€', Notes: 'Rastliny aj umelé, dbajte na bezpečné materiály' }
  ]"
/>

          <!-- Tips section -->
          <section class="equipment-tips">
            <h2>Tipy pre začiatočníkov</h2>
            <ul>
              <li>Vyberajte vybavenie vhodné na veľkosť akvária.</li>
              <li>Sledujte recenzie a overujte kvalitu produktov.</li>
              <li>Nepreháňajte to s dekoráciami – nechajte rybám dostatok miesta na plávanie.</li>
              <li>Pravidelne čistite filter a kontrolujte teplotu vody.</li>
              <li>Investujte do testovacích sád vody pre sledovanie kvality vody.</li>
            </ul>
          </section>
  
          <!-- Call to action -->
          <section class="home-cta">
            <p>
              Chcete sa dozvedieť viac o začiatočníckom akváriovom vybavení a ďalších tipoch?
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
  import Table from '@/components/Table.vue'
  export default {
    name: 'EquipmentView',
    components: {
      InfoCard,
      PageHeader,
      Table
    },
    methods: {
      goToAbout() {
        this.$router.push('/about')
      }
    }
  }
  </script>
  