import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from "@angular/core";
import { provideRouter, withHashLocation } from "@angular/router";
import { routes } from "./app.routes";
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withHashLocation() mantiene URLs con hash (#/, #/consultar, #/crear) igual que la SPA original
    // Si despliegas en un servidor configurado para SPA, puedes quitar withHashLocation() parausar rutas limpias (/consultar).
    provideRouter(routes, withHashLocation()),
  ],
};
