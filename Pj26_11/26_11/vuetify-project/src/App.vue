<template>
  <v-app>

    <v-app-bar class="px-4">
      <h2>Gestor de productos</h2>
      <v-spacer/>
      <v-btn to="/">Productos por categoria</v-btn>
      <v-btn to="/gestor">Administrador de productos</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>
  //
</script>
