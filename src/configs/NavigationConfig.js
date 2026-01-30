import { DashboardOutlined } from "@ant-design/icons";
import { APP_PREFIX_PATH } from "configs/AppConfig";

const dashBoardNavTree = [
  {
    key: "dashboards",
    path: `${APP_PREFIX_PATH}/dashboards`,
    title: "sidenav.dashboard",
    icon: DashboardOutlined,
    breadcrumb: false,
    isGroupTitle: true,
    submenu: [
      {
        key: "dashboards-default",
        path: `${APP_PREFIX_PATH}/dashboards/default`,
        title: "NNDSP Engineers",
        icon: DashboardOutlined,
        breadcrumb: false,
        submenu: [],
      },
    ],
  },
];

const apps = [
  {
    key: "service",
    path: `${APP_PREFIX_PATH}/dashboards`,
    title: "Service",
    icon: DashboardOutlined,
    breadcrumb: false,
    submenu: [
      {
        key: "service.list",
        path: `${APP_PREFIX_PATH}/ServicesList`,
        title: "Service List",
        icon: DashboardOutlined,
        breadcrumb: false,
        submenu: [],
      },
      {
        key: "service.add",
        path: `${APP_PREFIX_PATH}/ServicesAdd`,
        title: "Add Service",
        icon: DashboardOutlined,
        breadcrumb: false,
        submenu: [],
      },
    ],
  },
];
const projects = [
  {
    key: "project",
    path: `${APP_PREFIX_PATH}/dashboards`,
    title: "Project",
    icon: DashboardOutlined,
    breadcrumb: false,
    submenu: [
      {
        key: "project.list",
        path: `${APP_PREFIX_PATH}/projectList`,
        title: "Project List",
        icon: DashboardOutlined,
        breadcrumb: false,
        submenu: [],
      },
      {
        key: "project.Add",
        path: `${APP_PREFIX_PATH}/projectAdd`,
        title: "Add Project",
        icon: DashboardOutlined,
        breadcrumb: false,
        submenu: [],
      },
    ],
  },
];

const enquiries = [
  {
    key: "Enquiries",
    path: `${APP_PREFIX_PATH}/enquiries`,
    title: "Enquiries",
    icon: DashboardOutlined,
    breadcrumb: false,
    submenu: [], // empty means no dropdown
  },
];
const navigationConfig = [...apps, ...projects, ...enquiries];

export default navigationConfig;
