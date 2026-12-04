<template>

    <v-container>
        <!--Se reciben los props del formulario-->
        <Formulario
            titulo="Agregar producto"
            texto-boton="Guardar"
            :cargando="store.cargando"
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
import { reactive } from 'vue';
import {useRouter} from "vue-router"
import { useProductosStore } from '@/stores/Productos';
import Formulario from '@/components/Formulario.vue';
import type { ProductoFormulario } from '@/interfaces/Producto';
//import { useRoute } from 'vuetify/lib/composables/router.mjs';

const router = useRouter()

const store = useProductosStore()

const snackbar = reactive({
    show: false,
    color: "success",
    text: ""
})

async function guardarProducto(datos: ProductoFormulario){
    await store.agregarProducto({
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

</script>


