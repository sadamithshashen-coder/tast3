/* eslint-env node */

module.exports = function (/* ctx */) {
  return {
    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-js
    build: {
      target: {
        browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
        node: 'node16'
      },

      vueRouterMode: 'history', // available values: 'hash', 'history'
      // vueRouterBase: process.env.DEPLOY_ROUTER_BASE, // do not use if using subfolder on dev/test
      // viteVuePluginOptions: {},

      // showProgress: false,
    },

    devServer: {
      // https: true,
      open: true // opens browser window automatically
    },

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-js#Property%3A-framework
    framework: {
      config: {},

      // iconSet: 'material-icons', // Quasar icon set
      // lang: 'en-US', // Quasar language pack

      // For special cases outside of where the auto-import strategy can have an impact
      // (like functional components as one of the examples),
      // you can manually specify Quasar components/directives to be available everywhere:
      //
      // components: [],
      // directives: [],

      // Quasar plugins
      plugins: ['Notify', 'Dialog']
    },

    css: [
      'app.sass'
    ],

    animations: 'all', // --- includes all animations
    ssr: {
      // ssr: false, // (default) Server Side Rendering (SSR) is not enabled
      // pwa: false // (default) PWA is not enabled
    }
  }
}