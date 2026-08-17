import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    // Must be an explicit IPv4 bind: the default resolves to [::1] only on some hosts, and port
    // forwarding (remote dev containers, SSH tunnels) dials 127.0.0.1, which then has no listener.
    host: '127.0.0.1',
    port: 3000
  }
})
