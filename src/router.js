import { lazy } from "solid-js";
import { createRouter } from "@solidjs/router";
import RouteProtector from "./pages/RouteProtector.jsx";

export const Router = createRouter({
  routes: [
    { path: "/", component: lazy(() => import("./pages/Login.jsx")) },
    {
      component: RouteProtector,
      children: [
        {
          path: "/dashboard",
          component: lazy(() => import("./pages/Dashboard.jsx")),
        },
      ],
    },
    { path: "/auth", component: lazy(() => import("./pages/Auth.jsx")) },
    { path: "*404", component: lazy(() => import("./pages/NotFound.jsx")) },
  ],
});

export const { paths } = Router;
