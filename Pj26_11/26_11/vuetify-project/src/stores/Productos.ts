import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';
import type { Producto, ProductoFormulario } from '../interfaces/Producto.ts'

export const useProductosStore = defineStore("productos", () => {
    // State
        const API_URL = "https://dummyjson.com"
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
                const res = await axios.get(`${API_URL}/products`);
                productos.value = res.data.products;
            }catch (e){
                console.log("Error: ", e);
            }finally{
                cargando.value = false;
            }
        }

        async function obtenerProducto({
            id,
            onComplete,
            onError
        }: {
            id: number;
            onComplete?: (res: any) => void,
            onError?: (error: unknown) => void  //Function
        }) : Promise<void>  {
            cargando.value = true
            try{
                const res = await axios.get(`${API_URL}/products/${id}`)
                producto.value = res.data
                onComplete?.(res)

            }catch(e){
                console.log("Error: ",e)
                onError?.(e)
            }finally{
                cargando.value = false
            }
        }

        async function agregarProducto({ datos, onComplete, onError} : {
            datos: ProductoFormulario;
            onComplete?: (res: any) => void;
            onError?: (error: unknown) => void;

        }) : Promise<void>{
            cargando.value = true;
            try{
                const res = await axios.post(`${API_URL}/products/add`, datos)
                onComplete?.(res)
            }catch(e){
                console.log("Error: ", e)
                onError?.(e)
            }finally{
                cargando.value = false
            }
        }

        async function editarProducto({ id, datos, onComplete, onError} : {
            id: number;
            datos: ProductoFormulario;
            onComplete?: (res: any) => void;
            onError?: (error: unknown) => void;

        }) : Promise<void>{
            cargando.value = true;
            try{
                const res = await axios.put(`${API_URL}/products/${id}`, datos)
                onComplete?.(res)
            }catch(e){
                console.log("Error: ", e)
                onError?.(e)
            }finally{
                cargando.value = false
            }
        }

        async function eliminarProducto({ id, onComplete, onError} : {
            id: number;
            onComplete?: (res: any) => void;
            onError?: (error: unknown) => void;

        }) : Promise<void>{
            cargando.value = true;
            try{
                const res = await axios.delete(`${API_URL}/products/${id}`)
                onComplete?.(res)
            }catch(e){
                console.log("Error: ", e)
                onError?.(e)
            }finally{
                cargando.value = false
            }
        }

        return {
            producto,
            productos,
            cargando,
            categoriaSeleccionada,
            categorias,
            productosFiltrados,
            obtenerProductos,
            obtenerProducto,
            agregarProducto,
            editarProducto,
            eliminarProducto
        }
});