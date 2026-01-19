<template>
    <div class="card" @click="$emit('select')">
      <img :src="`/images/${experience.image}`"/>
      <div class="card__text">{{ experience.name }}</div>
    </div>
  </template>
  
  <script>
  export default {
    name: "ExperienceCard",
    props: {
      experience: {
        type: Object,
        required: true
      }
    }
  }
  </script>
  