<template>
    <v-container>
        <div class="d-flex align-center justify-space-between mb-6">
            <h1>Administrador de productos</h1>
            <v-btn to="/gestor/agregar" color="blue">Agregar producto</v-btn>
        </div>
        </v-container>

        <!--Cargando-->
        <div v-if="store.cargando && store.productos.length" class="text-center">
            <v-progress-circular indeterminate />
            <p>Cargando...</p>
        </div>

        <!--Tabla-->
        <v-table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Titulo</th>
                    <th>Categoria</th>
                    <th>Precio</th>
                    <th>Existencia</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="p in store.productos" :key="p.id">
                    <td>{{ p.id }}</td>
                    <td>{{ p.title }}</td>
                    <td>{{ p.category }}</td>
                    <td>{{ p.price }}</td>
                    <td>{{ p.stock }}</td>
                    <td>
                        <v-btn
                            size="small"
                            variant="tonal"
                            class="mr-2"
                            @click="clickEditarProducto(p.id)"    
                        >
                            Editar
                        </v-btn>
                        <v-btn
                            size="small"
                            variant="tonal"
                            @click="clickEliminarProducto(p.id)"    
                        >
                            Eliminar
                        </v-btn>
                    </td>
                </tr>
            </tbody>
        </v-table>
</template>


<script setup lang="ts">
import { useProductosStore } from '@/stores/Productos';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

//Instancia del store
const store = useProductosStore()
//Instancia del router
const router = useRouter()

function clickEditarProducto(id: number){
    router.push(`/gestor/${id}/editar`)
}

function clickEliminarProducto(id: number){
    alert("Eliminar producto")
}

onMounted(() => {
    store.obtenerProductos()
})

</script>