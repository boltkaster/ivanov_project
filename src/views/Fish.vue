<template>
    <!-- Page-level background -->
    <div
      class="page-background"
      style="background-image: url('/images/background3.jpg')"
    >
      <div class="home">
        <!-- PageHeader -->
        <PageHeader
          title="Začiatočnícke ryby"
          subtitle="Odporúčané druhy pre vaše prvé akvárium"
          backgroundImage="/images/blue.jpg"
        />
  
        <!-- Content box -->
        <div class="content-box">
          <!-- Introduction -->
          <section class="fish-intro">
            <h2>Prečo vybrať správne ryby</h2>
            <p>
              Výber správnych druhov rýb je kľúčový pre úspešný začiatok v akvaristike.
              Niektoré ryby sú menej náročné na starostlivosť a vhodné pre začiatočníkov.
            </p>
            <p>
              Tento článok predstavuje populárne druhy rýb, ktoré sú odolné, nenáročné a ľahko sa udržiavajú.
            </p>
          </section>
  
          <!-- Recommended Fish -->
          <section class="fish-list">
            <h2>Odporúčané druhy</h2>
  
            <div class="home-cards">
              <InfoCard title="Gupky (Guppy)">
                <p>
                  Malé, farebné a aktívne ryby, ideálne pre začínajúcich akvaristov.  
                  Tolerujú rôzne podmienky vody a dobre sa množia.
                </p>
                <img
                  src="/images/guppy.jpg"
                  alt="Gupky"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
  
              <InfoCard title="Neóny (Neon Tetra)">
                <p>
                  Malé, pokojné ryby s jasnými farbami. Vyžadujú mierne kyslú a čistú vodu, ideálne do spoločenstva.
                </p>
                <img
                  src="/images/neon-tetra.jpg"
                  alt="Neon Tetra"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
  
              <InfoCard title="Mečúne (Swordtail)">
                <p>
                  Ľahko udržiavateľné a odolné ryby, ktoré tolerujú rôzne podmienky vody. Farebné samce vytvárajú krásnu dekoráciu akvária.
                </p>
                <img
                  src="/images/swordtail.jpg"
                  alt="Mečúne"
                  style="max-width: 100%; border-radius: 8px; margin: 1rem 0;"
                />
              </InfoCard>
            </div>
          </section>
          <h2>Iné ryby, ktoré by vám mohli vyhovovať</h2>
<Table
  :columns="['Name', 'Size', 'Compatibility', 'Notes']"
  :rows="[
    { Name: 'Neónka', Size: '3 cm', Compatibility: 'Peaceful', Notes: 'Vyžaduje mierne kyslú vodu, ideálne do skupiny 6+' },
    { Name: 'Gupka', Size: '4 cm', Compatibility: 'Peaceful', Notes: 'Farebné a aktívne, dobre sa množia' },
    { Name: 'Betta', Size: '6 cm', Compatibility: 'Aggressive to males', Notes: 'Samce neznášajú iných samcov, vhodné do samostatnej nádrže' },
    { Name: 'Mečúň (Swordtail)', Size: '5-6 cm', Compatibility: 'Peaceful', Notes: 'Odolný, dobre sa kombinuje s gupkami a neonkami' },
    { Name: 'Platy', Size: '4-5 cm', Compatibility: 'Peaceful', Notes: 'Mierne nenáročné, vhodné do spoločenského akvária' },
    { Name: 'Danio pruhovaný (Zebra Danio)', Size: '4-5 cm', Compatibility: 'Peaceful', Notes: 'Veľmi aktívny, vyžaduje priestor na plávanie' },
    { Name: 'Corydoras', Size: '5-6 cm', Compatibility: 'Peaceful', Notes: 'Dná ryba, čistí spodok akvária, veľmi mierumilovná' },
    { Name: 'Molinezia', Size: '5-7 cm', Compatibility: 'Peaceful', Notes: 'Farebná a odolná, vhodná pre začiatočníkov' }
  ]"
/>
          <!-- Fish Care Tips -->
          <section class="fish-tips">
            <h2>Tipy pre začiatočníkov</h2>
            <ul>
              <li>Začnite s malým množstvom rýb, aby ste lepšie sledovali kvalitu vody.</li>
              <li>Vyberajte druhy, ktoré sú kompatibilné spolu v jednom akváriu.</li>
              <li>Dávajte pozor na teplotu vody a pH, aby ryby prosperovali.</li>
              <li>Neprenášajte ryby naraz do nového akvária – postupná aklimatizácia je dôležitá.</li>
              <li>Pravidelne čistite akvárium a kontrolujte zdravotný stav rýb.</li>
            </ul>
          </section>  
          <!-- Call to action -->
          <section class="home-cta">
            <p>
              Chcete sa dozvedieť viac o začiatočníckych rybách a ich starostlivosti?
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
    name: 'Fish',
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
  