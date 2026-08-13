import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import { logger } from "./lib/logger";

const app = createApp(App);

app.use(createPinia());
app.use(router);

// Global uncaught exception handler
window.addEventListener("error", (event) => {
  logger.error("Uncaught error", {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    error: event.error?.stack ?? event.error,
  });
});

// Global unhandled promise rejection handler
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason;
  logger.error("Unhandled promise rejection", {
    reason: reason?.stack ?? reason,
    promise: event.promise,
  });
});

app.mount("#app");
