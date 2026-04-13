import { createBrowserRouter } from "react-router";
import { Layout } from "../components/Layout"
import { Inicio } from "../components/Inicio";
import { CadastrarComprador } from "../components/CadastrarComprador";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Inicio },
      { path: "cadastrar-comprador", Component: CadastrarComprador },
    ],
  },
]);
