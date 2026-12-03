<template>
    <v-card>
        <v-card-title>{{ titulo }}</v-card-title>
        <v-card-text>
            <v-form ref="formRef" @submit.prevent="guardarFormulario">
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
                    @click="emit('cancelar')"
                >
                    Cancelar
                </v-btn>
                <v-btn
                    color="primary"
                    type="submit"
                    :loading="cargando"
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
        valores?: ProductoFormulario | null;
    }>(), {
        textoBoton: "Guardar",
        cargando: false,
        valores: null
    }
)

const emit = defineEmits<{ //avisar del hijo al padre que se va hacer algo
    guardar: [datos: ProductoFormulario] // viene de la const form de abajo
    cancelar: []
    
}>()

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

async function guardarFormulario(){
    const {valid} = await formRef.value.validate()
    if(!valid){
        return
    }

    // Emitir funcion guardar(parametro) -> decirle del hijo al padre
    emit("guardar", {...form}) //enviando cada una de las unidades con la destructuracion???????????
    

}

</script>


