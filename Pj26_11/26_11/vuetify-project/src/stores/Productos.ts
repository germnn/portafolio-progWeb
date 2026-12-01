import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';
import type { Producto } from '../interfaces/Producto.ts'

export const useProductosStore = defineStore("productos", () => {
    // State
        const productos = ref<Producto[]>([]);
        const producto = ref<Producto | null>(null);
        const cargando = ref<boolean>(false);
        const categoriaSeleccionada = ref<string>("Todas");

    // Getters
        // Obtener todas la categorias
        const categorias = computed<string[]>(() => {
            const lista = productos.value.map(p => p.category);
            return [
                "Todas",
                ...new Set(lista)
            ]
        });

        // Obtener los productos filtrados
        const productosFiltrados = computed<Producto[]>(() => {
            if(categoriaSeleccionada.value === "Todas"){
                return productos.value;
            }
            return productos.value.filter(p => p.category === categoriaSeleccionada.value);
        });

    // Actions
        async function obtenerProductos() : Promise<void> {
            cargando.value = true;
            try{
                const res = await axios.get("https://dummyjson.com/products");
                productos.value = res.data.products;
            }catch (e){
                console.log("Error: ", e);
            }finally{
                cargando.value = false;
            }
        }

        return {
            producto,
            productos,
            cargando,
            categoriaSeleccionada,
            categorias,
            productosFiltrados,
            obtenerProductos
        }
});