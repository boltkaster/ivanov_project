<template>
    <div
      class="page-header"
      :style="headerStyle"
    >
      <div class="page-header__overlay">
        <h1 class="page-header__title">{{ title }}</h1>
        <p v-if="subtitle" class="page-header__subtitle">{{ subtitle }}</p>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'PageHeader',
  
    props: {
      title: {
        type: String,
        required: true
      },
      subtitle: {
        type: String,
        default: ''
      },
      backgroundImage: {
        type: String,
        default: '' // URL of background image
      }
    },
  
    computed: {
      headerStyle() {
        return {
          backgroundImage: this.backgroundImage
            ? `url(${this.backgroundImage})`
            : 'none'
        }
      }
    }
  }
  </script>
  