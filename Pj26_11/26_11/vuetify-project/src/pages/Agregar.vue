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
        v-model="snackbar"
        :color="snackbarColor"
        :timeout="snackbarTimeout"
    >
        {{ snackbarTexto }}
    </v-snackbar>
</template>


<script setup lang="ts">
import { ref } from 'vue';
import {useRouter} from "vue-router"
import { useProductosStore } from '@/stores/Productos';
import Formulario from '@/components/Formulario.vue';
import type { ProductoFormulario } from '@/interfaces/Producto';
//import { useRoute } from 'vuetify/lib/composables/router.mjs';

const router = useRouter()

const store = useProductosStore()

const snackbar = ref(false)
const snackbarColor = ref("")
const snackbarTexto = ref("")
const snackbarTimeout = ref(3000)

function mostrarMensaje(texto: string, color: string){
    snackbarTexto.value = texto
    snackbarColor.value = color
    snackbar.value = true
}

async function guardarProducto(datos: ProductoFormulario){
    await store.agregarProducto({
        datos: datos,
        //datos
        onComplete: (res) => {
            // Mensaje exito
            mostrarMensaje("Producto agregado correctamente", "success")
        },
        onError: (error) => {
            // Mensaje error
            mostrarMensaje("No se pudo agregar el producto", "error")
        }

    })


}

function regresar(){
    router.push("/gestor")
}

</script>


