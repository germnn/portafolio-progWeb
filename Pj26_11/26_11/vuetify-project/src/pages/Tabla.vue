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
        <v-snackbar
            v-model="snackbar.show"
            :color="snackbar.color"
            :timeout="3000"
        >
            {{  snackbar.text}}
        </v-snackbar>

        <v-dialog v-model="dialogEliminar" max-width="450">
            <v-card>
                <v-card-title>Eliminar producto</v-card-title>
                <v-card-text>
                    ¿Desea eliminar el producto: {{ idEliminar }}?
                </v-card-text>
                <v-card-actions>
                    <v-btn variant="text" @click="dialogEliminar=false">Cancelar</v-btn>
                    <v-btn @click="eliminarProducto" :loading="store.cargando" variant="flat">Eliminar</v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
</template>


<script setup lang="ts">
import { useProductosStore } from '@/stores/Productos';
import { onMounted, ref, reactive } from 'vue';
import { useRouter } from 'vue-router';

//Instancia del store
const store = useProductosStore()
//Instancia del router
const router = useRouter()
//indicar para mostarr u ocultar el dialog
const dialogEliminar = ref<boolean>(false)
// Id para identificar el elemento a borrar
const idEliminar = ref<number | null>(null)

const snackbar = reactive({
    show: false,
    color: "success",
    text: ""
})


function clickEditarProducto(id: number){
    router.push(`/gestor/${id}/editar`)
}

function clickEliminarProducto(id: number){
    //alert("Eliminar producto")
    idEliminar.value=id
    dialogEliminar.value=true

}

async function eliminarProducto() :  Promise<void> {
    if(idEliminar.value === null){
        return
    }
    await store.eliminarProducto({
        id: idEliminar.value,
        onComplete: (res) => {
            // Mensaje exito
            snackbar.text = "Producto eliminado con exito"
            snackbar.color = "success"
            snackbar.show = true
            setTimeout(() =>{
                dialogEliminar.value = false
            }, 2000)
        },
        onError: (error) => {
            // Mensaje error
            snackbar.text = "No se pudo eliminar el producto"
            snackbar.color = "error"
            snackbar.show = true
            setTimeout(() =>{
                dialogEliminar.value = false
            }, 2000)
        }
    })
    
}

onMounted(() => {
    store.obtenerProductos()
})

</script>



