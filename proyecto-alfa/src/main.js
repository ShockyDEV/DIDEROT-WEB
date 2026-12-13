import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

// The type is served from here (npm packages, bundled by Vite) and not from a
// third party, so that nobody is tracked just for reading a page.
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/newsreader/opsz-italic.css'
import '@fontsource-variable/instrument-sans/wght.css'

import './styles/tokens.css'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
