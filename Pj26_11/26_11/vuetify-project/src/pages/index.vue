<template>
  <v-container>
    <h1>Productos</h1>
    <!-- DEPLOY: se corrigió "varian" -> "variant" y "v-progress-bar" -> "v-progress-linear" (el componente/atributo anterior no existe y la página quedaba en blanco) -->
    <v-select
      v-model="store.categoriaSeleccionada"
      label="Categorias"
      :items="store.categorias"
      variant="outlined"
    />

    <div v-if="store.cargando">
      <v-progress-linear indeterminate></v-progress-linear>
      <p>Cargando...</p>
    </div> 
    <div v-else>
      <Tarjeta 
        v-for="producto in store.productosFiltrados" 
        :key="producto.id" 
        :producto="producto" 
      />
    </div>
  </v-container>
</template>

<script lang="ts" setup>
  import { useProductosStore } from '../stores/Productos';
  import { onMounted } from 'vue';
  // DEPLOY: se corrigió el nombre del import (antes "Terjata"), por eso <Tarjeta> no se renderizaba y no se veían los productos.
  import Tarjeta from '../components/Tarjeta.vue'

  const store = useProductosStore();

  onMounted(() => {
    store.obtenerProductos();
  })
   
</script>
