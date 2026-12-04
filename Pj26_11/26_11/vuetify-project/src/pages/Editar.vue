<template>

    <v-container>
        <!--Se reciben los props del formulario-->
        <Formulario
            titulo="Editar producto"
            texto-boton="Guardar"
            :cargando="store.cargando"
            :valores="valoresFormulario"
            @guardar="guardarProducto"
            @cancelar="regresar"
        />
    </v-container>

    <v-snackbar
        v-model="snackbar.show"
        :color="snackbar.color"
        :timeout="3000"
    >
        {{  snackbar.text}}
    </v-snackbar>
</template>


<script setup lang="ts">
import { reactive , onMounted, computed} from 'vue';
import {useRouter, useRoute} from "vue-router"
import { useProductosStore } from '@/stores/Productos';
import Formulario from '@/components/Formulario.vue';
import type { ProductoFormulario } from '@/interfaces/Producto';

const router = useRouter()
const store = useProductosStore()
const route = useRoute()
const id = Number(route.params.id)

const snackbar = reactive({
    show: false,
    color: "success",
    text: ""
})

const valoresFormulario = computed<ProductoFormulario | null>(() => {
    if(!store.producto){
        return null
    }
    return{
        title: store.producto.title,
        price: store.producto.price,
        stock: store.producto.stock,
        description: store.producto.description,
        thumbnail: store.producto.thumbnail,
        category: store.producto.category
    }
})

async function guardarProducto(datos: ProductoFormulario){
    await store.editarProducto({
        id,
        datos: datos,
        //datos
        onComplete: (res) => {
            // Mensaje exito
            snackbar.text = "Producto guardado con exito"
            snackbar.color = "success"
            snackbar.show = true
            setTimeout(() =>{
                regresar()
            }, 1000)
        },
        onError: (error) => {
            // Mensaje error
            snackbar.text = "Error al guardar el producto"
            snackbar.color = "error"
            snackbar.show = true
        }

    })
}

function regresar(){
    router.push("/gestor")
}

onMounted(() =>{
    store.obtenerProducto({id})
})
</script>


