import { createApp } from "vue"

import App from "./App.vue"
import router from "./router"
import { reveal, spotlight } from "./directives"

import "@fortawesome/fontawesome-free/css/all.min.css"
import "./main.css"

createApp(App)
  .use(router)
  .directive("reveal", reveal)
  .directive("spotlight", spotlight)
  .mount("#app")
