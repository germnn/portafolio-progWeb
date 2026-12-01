/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// DISEÑO: se registran TODOS los componentes y directivas de Vuetify.
// Sin esto, <v-app-bar>, <v-card>, <v-btn>, <v-select>, etc. quedaban como etiquetas sin estilo
// (la página se veía "sin diseño" aunque el tema ya aplicara el fondo).
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  // DISEÑO: registro global de componentes/directivas
  components,
  directives,
  theme: {
    // TEMA: 'light' fuerza el fondo blanco (antes 'system' usaba el modo oscuro del sistema operativo).
    // Para volver al modo automático, cambia 'light' por 'system'.
    defaultTheme: 'light',
  },
})
