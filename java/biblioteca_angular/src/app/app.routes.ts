import { Routes } from "@angular/router";
import { Inicio } from "./components/inicio/inicio";
import { Consultar } from "./components/consultar/consultar";
import { Crear } from "./components/crear/crear";
import { DetalleLibro } from "./components/detalle-libro/detalle-libro";
export const routes: Routes = [
  { path: "", component: Inicio },
  { path: "consultar", component: Consultar },
  { path: "crear", component: Crear },
  { path: "libro/:id", component: DetalleLibro },
  { path: "**", redirectTo: "" },
];
