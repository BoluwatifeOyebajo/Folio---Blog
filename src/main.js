import { createApp } from 'vue'
import router from './router/index.js'
import App from './App.vue'

const app = createApp(App)

app.use(router)

// Global error handler
app.config.errorHandler = (err, instance, info) => {
  console.error('[Global Error Handler]', { err, info })
}

// Global warning handler (dev)
app.config.warnHandler = (msg, instance, trace) => {
  console.warn('[Vue Warning]', msg, trace)
}

app.mount('#app')
