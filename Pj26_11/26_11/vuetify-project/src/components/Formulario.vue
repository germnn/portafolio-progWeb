<template>
    <v-card>
        <v-card-title>Titulo de Formulario</v-card-title>
        <v-card-text>
            <v-form ref="fornRef" @submit.prevent="">
                <v-text-field
                    v-model="form.title"
                    label="Titulo"
                    :rules="[rules.required]"
                />
                <v-text-field
                    v-model="form.category"
                    label="Categoria"
                    :rules="[rules.required]"
                />
                <v-text-field
                    v-model="form.price"
                    label="Precio"
                    type="number"
                    :rules="[rules.required, rules.price]"
                />
                <v-text-field
                    v-model="form.stock"
                    label="Stock"
                    type="number"
                    :rules="[rules.required, rules.stock]"
                />
                <v-text-field
                    v-model="form.description"
                    label="Descripcion"
                    :rules="[rules.required]"
                />
                <v-text-field
                    v-model="form.thumbnail"
                    label="Imagen"
                    :rules="[rules.required]"
                />
                <v-btn
                    class="mr-2"
                    variant="outlined"
                    @click=""
                >
                    Cancelar
                </v-btn>
                <v-btn
                    color="primary"
                    type="submit"
                    loading=""

                >
                    {{ textoBoton }}
                </v-btn>
                
            </v-form>
        </v-card-text>
    </v-card>


</template>



<script setup lang="ts">
import {ref,reactive, watch} from "vue"
import type {ProductoFormulario } from "@/interfaces/Producto.ts"

//parametros que recibe el componente
const props = withDefaults(
    defineProps<{
        titulo: string;
        textoBoton: string;
        cargando: boolean;
        valores: ProductoFormulario | null;
    }>(), {
        textoBoton: "Guardar",
        cargando: false,
        valores: null
    }
)


const formRef = ref();

const form = reactive<ProductoFormulario>({
    title: "",
    price: 0,
    stock: 0,
    category: "",
    description: "",
    thumbnail: ""
})


const rules = {
    //required: condicion de validacion true || "mensaje"
    required: (v: unknown) => !!v || "Dato obligatorio",
    price: (v: number) => v > 0 || "El precio debe ser mayor a 0",
    stock: (v: number) => v >= 0 || "La existencia no puede ser negativa"

}

watch(
    () => props.valores, (valores) => {
        if(valores){
            form.title = valores.title
            form.category = valores.category
            form.price = valores.price
            form.description = valores.description
            form.stock = valores.stock
            form.thumbnail = valores.thumbnail
        }
    }, {
        immediate: true
    }

)

</script>


