import React from "react";
import { AUTH_PREFIX_PATH, APP_PREFIX_PATH } from "configs/AppConfig";

export const publicRoutes = [
  {
    key: "login",
    path: `${AUTH_PREFIX_PATH}/login`,
    component: React.lazy(
      () => import("views/auth-views/authentication/login"),
    ),
  },
  {
    key: "register",
    path: `${AUTH_PREFIX_PATH}/register`,
    component: React.lazy(
      () => import("views/auth-views/authentication/register"),
    ),
  },
  {
    key: "forgot-password",
    path: `${AUTH_PREFIX_PATH}/forgot-password`,
    component: React.lazy(
      () => import("views/auth-views/authentication/forgot-password"),
    ),
  },
];

export const protectedRoutes = [
  {
    key: "dashboard.default",
    path: `${APP_PREFIX_PATH}/dashboards/default`,
    component: React.lazy(() => import("views/app-views/dashboards/default")),
  },
  {
    key: "service.list",
    path: `${APP_PREFIX_PATH}/ServicesList`,
    component: React.lazy(() => import("views/app-views/services/ServiceList")),
  },
  {
    key: "service.add",
    path: `${APP_PREFIX_PATH}/ServicesAdd`,
    component: React.lazy(() => import("views/app-views/services/setviceAdd")),
  },
  {
    key: "project.list",
    path: `${APP_PREFIX_PATH}/projectList`,
    component: React.lazy(() => import("views/app-views/project/ProjectList")),
  },
  {
    key: "project.Add",
    path: `${APP_PREFIX_PATH}/projectAdd`,
    component: React.lazy(() => import("views/app-views/project/ProjectAdd")),
  },
  {
    key: "enquiries",
    path: `${APP_PREFIX_PATH}/enquiries`,
    component: React.lazy(() => import("views/app-views/enquiries/Enquiries")),
  },
];
